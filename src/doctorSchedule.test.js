import test, { before, after } from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'vite'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { routeLocationKey } from 'vue-router'
import { doctors, firstColumn, initialDay } from './data/doctorSchedule.js'

// Independently transcribed doctor rows from the supplied January 2027 sheet.
// Blue and black stars both mean working; green 特 marks are not clinic shifts.
const roster = {
    洪榮偉: { 2: '早午', 12: '午晚', 15: '早午', 16: '早午', 19: '午晚', 22: '早午', 23: '早午', 26: '午晚', 29: '早午', 30: '早午' },
    林正: { 2: '早午', 4: '早午晚', 7: '早午晚', 8: '早午', 9: '早午', 11: '早午晚', 14: '早午晚', 15: '早午', 16: '早午', 18: '早午晚', 21: '早午晚', 22: '早午', 23: '早午', 25: '早午晚', 28: '早午晚', 29: '早午', 31: '早午' },
    李繼忠: { 6: '早午', 13: '早午', 20: '早午', 27: '早午' },
    顏士容: { 4: '早午晚', 5: '午晚', 8: '早午晚', 9: '早午', 11: '早午晚', 12: '午晚', 15: '早午晚', 16: '早午', 18: '早午晚', 19: '午晚', 22: '早午晚', 23: '早午', 25: '早午晚', 26: '午晚', 29: '早午晚', 30: '早午', 31: '早午' },
    吳冠勳: { 6: '早午', 9: '早午', 11: '早午晚', 12: '午晚', 13: '早午', 14: '早午晚', 18: '早午晚', 19: '午晚', 20: '早午', 21: '早午晚', 25: '早午晚', 26: '午晚', 27: '早午', 28: '早午晚', 31: '早午' },
    陳詩婷: { 4: '早午', 5: '午', 6: '早午', 8: '午晚', 11: '早午', 12: '午', 13: '早午', 14: '早午晚', 15: '早午晚', 21: '早午晚', 22: '早午晚', 25: '早午', 26: '午', 27: '早午', 28: '早午晚', 29: '早午晚', 31: '早午' },
    陳炫甄: { 2: '早午', 5: '午晚', 6: '早午', 7: '午晚', 8: '早午', 9: '早午', 12: '午晚', 13: '早午', 14: '早午', 15: '早午', 16: '早午', 19: '午晚', 20: '早午', 21: '午晚', 22: '早午', 23: '早午', 26: '午晚', 27: '早午', 28: '早午', 29: '早午', 30: '早午', 31: '早午' },
    陳品齊: { 2: '早午', 5: '午晚', 6: '早午', 7: '早午', 8: '早午', 9: '早午', 12: '午晚', 13: '早午', 14: '午晚', 15: '早午', 16: '早午', 19: '午晚', 20: '早午', 21: '早午', 22: '早午', 23: '早午', 26: '午晚', 27: '早午', 28: '午晚', 29: '早午', 30: '早午', 31: '早午' },
    高啟聖: { 2: '早午', 6: '早午', 7: '早午晚', 8: '早午晚', 9: '早午', 13: '早午', 14: '早午晚', 15: '早午晚', 16: '早午', 20: '早午', 21: '早午晚', 22: '早午晚', 23: '早午', 27: '早午', 28: '早午晚', 29: '早午晚', 30: '早午', 31: '早午' },
}
const clinicHours = {
    ...Object.fromEntries([4, 6, 11, 13, 25, 27].map(day => [`${day}-午-陳詩婷`, '14:00–16:00'])),
    '25-早-顏士容': '11:30–14:00',
    '26-晚-陳品齊': '17:00–19:00',
}

let server, Schedule
const text = html => html.replace(/<[^>]+>|\s/g, '')

async function render(day, doctor) {
    const app = createSSRApp(Schedule)
    app.provide(routeLocationKey, { query: { day: String(day), doctor } })
    return renderToString(app)
}

before(async () => {
    server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom', optimizeDeps: { noDiscovery: true, include: [] } })
    Schedule = (await server.ssrLoadModule('/src/components/DoctorSchedule.vue')).default
})
after(async () => { await server?.close() })

test('the date tab defaults to Taipei today within January and a clinic day outside it', async () => {
    assert.equal(initialDay(new Date('2026-12-31T15:59Z')), 2)
    assert.equal(initialDay(new Date('2026-12-31T16:00Z')), 1)
    assert.equal(initialDay(new Date('2027-01-24T16:00Z')), 25)
    const html = await render()
    assert.match(html, /id="date-tab"[^>]+aria-selected="true"/)
    assert.ok(text(html).includes('2027年1月獸醫師班表'))
    assert.match(html, /1\/1（元旦）、1\/3、1\/10、1\/17、1\/24 全日休診/)
    assert.match(html, /1\/31（日）補開早診及午診，晚診休診/)
    assert.match(html, /橘色標示為醫師在該診別的實際看診時間。/)
    assert.match(html, /休診（1\/31 早、午診除外）/)
    assert.doesNotMatch(html, /請假|2026 年 12 月|班表待公告/)
})

test('the month calendar has all 31 dates, their correct weekdays and closures', async () => {
    const html = await render(1)
    const labels = [...html.matchAll(/aria-label="(1月\d+日週.[^"]*)"/g)].map(match => match[1])
    assert.equal(labels.length, 31)
    assert.equal(firstColumn, 4)
    labels.forEach((label, index) => {
        const day = index + 1
        const weekday = '日一二三四五六'[new Date(Date.UTC(2027, 0, day)).getUTCDay()]
        const status = [1, 3, 10, 17, 24].includes(day) ? '全日休診' : day === 31 ? '補診' : ''
        assert.equal(label, `1月${day}日週${weekday}${status}`)
    })
    assert.match(html, /<strong[^>]*>全日休診<\/strong>/)
    assert.match(await render(31), /<strong[^>]*>補開早診及午診，晚診休診<\/strong>/)
})

test('all 93 daily sessions match the roster and show specified hours as consultation times', async () => {
    for (let day = 1; day <= 31; day++) {
        const html = await render(day)
        const shifts = [...html.matchAll(/<div class="roster"[^>]*>([\s\S]*?)<\/div>/g)]
        assert.equal(shifts.length, 3)
        shifts.forEach((shift, i) => {
            const period = '早午晚'[i]
            const expected = Object.entries(roster).filter(([, dates]) => dates[day]?.includes(period)).map(([doctor]) => {
                const time = clinicHours[`${day}-${period}-${doctor}`]
                if (time) assert.ok(shift[1].includes(`aria-label="${doctor} ${time} 看診，查看醫師班表"`))
                return doctor + (time ? `${time}看診` : '')
            })
            assert.equal(text(shift[1]), expected.join('') || '休診', `1/${day} ${period}診`)
        })
    }
})

test('each doctor’s monthly table shows all scheduled dates and consultation times without week controls', async () => {
    assert.deepEqual(doctors.map(name => name.replace(/\s/g, '')), Object.keys(roster))
    for (const [doctor, dates] of Object.entries(roster)) {
        const html = await render(11, doctor)
        assert.match(html, /id="doctor-tab"[^>]+aria-selected="true"/)
        assert.ok(text(html).includes('1/1–1/31'))
        assert.match(html, /橘色標示為醫師在該診別的實際看診時間。/)
        assert.doesNotMatch(html, /上一週|下一週|本週未排診/)
        const expectedDays = Object.keys(dates).map(Number)
        const columns = [...html.matchAll(/<tbody[^>]*>([\s\S]*?)<\/tbody>/g)].map(match => match[1])
        const split = Math.floor(expectedDays.length / 2)
        assert.deepEqual(columns.map(column => (column.match(/<tr\b/g) || []).length),
            [split, expectedDays.length - split], doctor)
        const body = columns.join('')
        const rows = [...body.matchAll(/<tr[^>]*><th[^>]*>[\s\S]*?查看1月(\d+)日全部醫師([\s\S]*?)<\/tr>/g)]
        assert.deepEqual(rows.map(row => Number(row[1])), expectedDays, `${doctor}, all dates`)
        for (const [, day, row] of rows) {
            const cells = [...row.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)]
            assert.equal(cells.length, 3)
            cells.forEach((cell, i) => {
                const period = '早午晚'[i]
                const time = clinicHours[`${day}-${period}-${doctor}`]
                const status = dates[day].includes(period) ? '看診' : '未排診'
                assert.equal(text(cell[1]), time ? time + '看診' : status, `${doctor} 1/${day} ${period}診`)
            })
        }
    }
})

test('the day in a doctor link does not limit results to a single week', async () => {
    const monthView = await render(1, '顏士容')
    assert.equal(await render(25, '顏士容'), monthView)
    assert.equal(await render(31, '顏士容'), monthView)
    assert.match(monthView, /補診/)
    assert.ok(text(monthView).includes('11:30–14:00看診'))
})
