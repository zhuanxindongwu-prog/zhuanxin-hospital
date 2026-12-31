import test, { before, after } from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'vite'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'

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
const leaveTimes = {
    ...Object.fromEntries([4, 6, 11, 13, 25, 27].map(day => [`${day}-午-陳詩婷`, '14:00–16:00'])),
    '25-早-顏士容': '11:30–14:00',
    '26-晚-陳品齊': '17:00–19:00',
}

let server, html, cards
const text = value => value.replace(/<[^>]*>/g, '').trim()
const names = value => [...value.matchAll(/<(span|div)\b[^>]*class="doctor"[^>]*>([\s\S]*?)<\/\1>/g)]
    .map(match => text(match[2]).replace(/\s/g, ''))
before(async () => {
    server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom', optimizeDeps: { noDiscovery: true, include: [] } })
    const { default: Schedule } = await server.ssrLoadModule('/src/components/DoctorSchedule.vue')
    html = await renderToString(createSSRApp(Schedule))
    cards = [...html.matchAll(/<article[^>]*class="day-card"[^>]*>([\s\S]*?)<\/article>/g)].map(match => match[1])
})
after(async () => { await server?.close() })

test('January schedule renders all 31 dates in order with the actual weekdays', () => {
    assert.match(html, /<h1[^>]*>2027 年 1 月獸醫師班表<\/h1>/)
    assert.equal(cards.length, 31)
    cards.forEach((card, index) => {
        assert.equal(text(card.match(/<h2[^>]*>(.*?)<\/h2>/)[1]), `1月${index + 1}日`)
        const weekday = '日一二三四五六'[new Date(Date.UTC(2027, 0, index + 1)).getUTCDay()]
        assert.match(card, new RegExp(`週${weekday}`))
    })
})

test('shifts match the January roster with leave limited to the specified time ranges', () => {
    assert.equal(cards.length, 31)
    cards.forEach((card, index) => {
        const shifts = [...card.matchAll(/<section[^>]*class="[^"]*\bshift-row\b[^"]*"[^>]*>([\s\S]*?)<\/section>/g)]
        assert.equal(shifts.length, 3)
        shifts.forEach((shift, periodIndex) => {
            const period = '早午晚'[periodIndex]
            const expected = Object.entries(roster).filter(([, days]) => days[index + 1]?.includes(period)).map(([doctor]) => {
                const time = leaveTimes[`${index + 1}-${period}-${doctor}`]
                return doctor + (time ? `${time}休診` : '')
            }).sort()
            assert.deepEqual(names(shift[1]).sort(), expected.length ? expected : ['休診'], `1/${index + 1} ${period}診`)
        })
    })
})

test('the notice and calendar distinguish full closures from the extra clinics on January 31', () => {
    const closedDays = cards.flatMap((card, index) => card.includes('全日休診') ? [index + 1] : [])
    assert.deepEqual(closedDays, [1, 3, 10, 17, 24])
    assert.match(html, /週日<\/dt>[\s\S]*?休診（1\/31 早、午診除外）/)
    assert.match(html, /1\/1（元旦）、1\/3、1\/10、1\/17、1\/24 全日休診/)
    assert.match(html, /1\/31（日）補開早診及午診，晚診休診/)
    assert.match(html, /醫師姓名旁標示的時間為該醫師休診時段，其餘排班時間照常看診。/)
    assert.doesNotMatch(html, /2026 年 12 月|班表待公告/)
})

test('desktop weeks follow calendar boundaries and expose the same roster as mobile', () => {
    const tables = [...html.matchAll(/<table[^>]*class="schedule-table"[^>]*>([\s\S]*?)<\/table>/g)]
    assert.equal(tables.length, 5)
    const ranges = [[1, 3], [4, 10], [11, 17], [18, 24], [25, 31]]
    tables.forEach((table, index) => {
        const dates = [...table[1].matchAll(/<strong[^>]*>(.*?)<\/strong>/g)].map(match => text(match[1]))
        const [first, last] = ranges[index]
        assert.deepEqual(dates, Array.from({ length: last - first + 1 }, (_, offset) => `1月${first + offset}日`))
        const rows = [...table[1].matchAll(/<tbody[^>]*>([\s\S]*?)<\/tbody>/g)][0][1]
        const periods = [...rows.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)]
        assert.equal(periods.length, 3)
        periods.forEach((row, period) => {
            const cells = [...row[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)]
            assert.equal(cells.length, dates.length)
            cells.forEach((cell, offset) => {
                const mobile = [...cards[first + offset - 1].matchAll(/<section[^>]*class="[^"]*\bshift-row\b[^"]*"[^>]*>([\s\S]*?)<\/section>/g)][period][1]
                assert.deepEqual(names(cell[1]), names(mobile), `${dates[offset]} ${'早午晚'[period]}診`)
            })
        })
    })
})
