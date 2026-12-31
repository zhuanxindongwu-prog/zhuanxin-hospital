<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { phoneHref, phoneNumber } from '../siteContact.js'
import { days, doctors, doctorMonth, firstColumn, initialDay, month, periods, year } from '../data/doctorSchedule.js'
import pets from '../assets/schedule-pets.png'

const { query } = useRoute()
const requestedDoctor = doctors.find(name => name.replace(/\s/g, '') === query.doctor)
const selectedNumber = ref(days.find(day => String(day.number) === query.day)?.number ?? initialDay())
const selectedDoctor = ref(requestedDoctor ?? doctors[0])
const byDoctor = ref(Boolean(requestedDoctor))
const showHours = ref(false)
const dateTab = ref(null)
const doctorTab = ref(null)
const panel = ref(null)

const selectedDay = computed(() => days[selectedNumber.value - 1])

// Keep a single table (including its sticky headings) on smaller screens.
const wideScreen = globalThis.matchMedia?.('(min-width: 53rem)')
const twoColumns = ref(wideScreen?.matches ?? true)
function updateColumns(event) {
    twoColumns.value = event.matches
}
onMounted(() => wideScreen?.addEventListener('change', updateColumns))
onUnmounted(() => wideScreen?.removeEventListener('change', updateColumns))

const monthColumns = computed(() => {
    const rows = doctorMonth(selectedDoctor.value)
    if (!twoColumns.value || rows.length < 2) return [rows]
    const split = Math.floor(rows.length / 2)
    return [rows.slice(0, split), rows.slice(split)]
})

const hours = [
    { weekdays: '一、四、五', time: '10:00 – 21:30' },
    { weekdays: '二', time: '13:00 – 21:00' },
    { weekdays: '三、六', time: '10:00 – 18:00' },
]
const dayHours = computed(() => {
    if (selectedDay.value.isClosed) return '全日休診'
    if (selectedDay.value.isExtra) return '補開早診及午診，晚診休診'
    return hours.find(group => group.weekdays.includes(selectedDay.value.weekday[1]))?.time
})

function moveTab(toDoctor) {
    byDoctor.value = toDoctor
    const tab = toDoctor ? doctorTab : dateTab
    tab.value.focus()
}

function moveDate(event, delta) {
    const number = selectedNumber.value + delta
    if (number < 1 || number > days.length) return
    selectedNumber.value = number
    event.currentTarget.children[number - 1].focus()
}

// Keep the selected day when returning from the doctor's monthly schedule.
async function switchView(day, name) {
    selectedNumber.value = day.number
    if (name) selectedDoctor.value = name
    byDoctor.value = Boolean(name)
    await nextTick()
    panel.value.focus({ preventScroll: true })
    if (panel.value.getBoundingClientRect().top < 90) panel.value.scrollIntoView({ block: 'start' })
}
</script>

<template>
    <main class="schedule-page editorial-brand">
        <header class="schedule-wrap">
            <div class="schedule-banner">
                <h1><span>{{ year }} 年 {{ month }} 月</span>獸醫師班表</h1>
                <div class="clinic-info">
                    <a :href="phoneHref" class="clinic-phone" :aria-label="'致電專心動物醫院 ' + phoneNumber">
                        <i class="bi bi-telephone" aria-hidden="true"></i>{{ phoneNumber }}
                    </a>
                    <button class="hours-toggle" :aria-expanded="showHours" aria-controls="clinic-hours"
                        @click="showHours = !showHours">
                        一般門診時間<i class="bi" :class="showHours ? 'bi-chevron-up' : 'bi-chevron-down'" aria-hidden="true"></i>
                    </button>
                </div>
            </div>
            <dl id="clinic-hours" v-show="showHours">
                <div v-for="group in hours" :key="group.time">
                    <dt>週{{ group.weekdays }}</dt>
                    <dd>{{ group.time }}</dd>
                </div>
                <div><dt>週日</dt><dd>休診（1/31 早、午診除外）</dd></div>
            </dl>
        </header>

        <div class="lookup-bar">
            <div class="schedule-wrap">
                <div class="lookup-tabs" role="tablist" aria-label="班表查詢方式"
                    @keydown.left.prevent="moveTab(!byDoctor)" @keydown.right.prevent="moveTab(!byDoctor)"
                    @keydown.home.prevent="moveTab(false)" @keydown.end.prevent="moveTab(true)">
                    <button id="date-tab" ref="dateTab" role="tab" aria-controls="lookup-panel"
                        :aria-selected="!byDoctor" :tabindex="byDoctor ? -1 : 0" @click="byDoctor = false">
                        <i class="bi bi-calendar4" aria-hidden="true"></i>依日期查詢
                    </button>
                    <button id="doctor-tab" ref="doctorTab" role="tab" aria-controls="lookup-panel"
                        :aria-selected="byDoctor" :tabindex="byDoctor ? 0 : -1" @click="byDoctor = true">
                        <i class="bi bi-person" aria-hidden="true"></i>依醫師查詢
                    </button>
                </div>
                <aside class="schedule-notice" aria-label="門診公告">
                    <p>1/1（元旦）、1/3、1/10、1/17、1/24 全日休診。</p>
                    <p>1/31（日）補開早診及午診，晚診休診。</p>
                </aside>
            </div>
        </div>
        <div class="schedule-wrap">
            <section id="lookup-panel" ref="panel" role="tabpanel" tabindex="-1"
                :aria-labelledby="byDoctor ? 'doctor-tab' : 'date-tab'"
                :class="['lookup-layout', byDoctor ? 'doctor-view' : 'date-view']">
                <template v-if="byDoctor">
                    <div class="doctor-picker">
                        <h2 id="doctor-label">選擇醫師</h2>
                        <div role="group" aria-labelledby="doctor-label" class="doctor-list">
                            <button v-for="doctor in doctors" :key="doctor" :aria-pressed="doctor === selectedDoctor"
                                @click="selectedDoctor = doctor">
                                {{ doctor }}
                            </button>
                        </div>
                        <select v-model="selectedDoctor" aria-labelledby="doctor-label" class="form-select">
                            <option v-for="doctor in doctors" :key="doctor" :value="doctor">{{ doctor }}</option>
                        </select>
                    </div>

                    <div class="results">
                        <div class="result-title">
                            <h2 aria-live="polite" aria-atomic="true">{{ selectedDoctor }} <span>獸醫師</span></h2>
                            <strong class="month-range">{{ month }}/1 – {{ month }}/{{ days.length }}</strong>
                            <img :src="pets" alt="" class="schedule-pets">
                        </div>

                        <div class="month-columns">
                            <table v-for="(rows, column) in monthColumns" :key="column" class="month-table"
                                :aria-label="selectedDoctor + '獸醫師出診時段' + (rows.length ? '，' + rows[0].day.date + '至' + rows.at(-1).day.date : '')">
                                <thead><tr>
                                    <th scope="col">日期</th>
                                    <th v-for="period in periods" :key="period.label" scope="col">
                                        <i class="bi" :class="period.icon" aria-hidden="true"></i>{{ period.label }}
                                    </th>
                                </tr></thead>
                                <tbody>
                                    <tr v-for="{ day, shifts } in rows" :key="day.number">
                                        <th scope="row">
                                            <button :aria-label="'查看' + day.date + '全部醫師'" @click="switchView(day)">
                                                <span>{{ month }}/{{ day.number }}</span>{{ day.weekday }}
                                                <small v-if="day.isExtra">補診</small>
                                            </button>
                                        </th>
                                        <td v-for="(shift, index) in shifts" :key="index">
                                            <i class="bi" :class="shift ? 'bi-check-lg' : 'bi-dash-lg'" aria-hidden="true"></i>
                                            <span class="visually-hidden">{{ shift ? '看診' : '未排診' }}</span>
                                            <small v-if="shift?.leave" class="leave-time"><span>{{ shift.leave }}</span> 休診</small>
                                        </td>
                                    </tr>
                                    <tr v-if="!rows.length"><td colspan="4" class="empty-month">
                                        {{ selectedDoctor }}獸醫師本月未排診
                                    </td></tr>
                                </tbody>
                            </table>
                        </div>
                        <div class="legend">
                            <span><i class="bi bi-check-lg" aria-hidden="true"></i>看診</span>
                            <span><i class="bi bi-dash-lg" aria-hidden="true"></i>未排診</span>
                        </div>
                    </div>
                </template>

                <template v-else>
                    <div class="month-picker">
                        <h2>{{ year }} 年 {{ month }} 月</h2>
                        <div class="weekdays" aria-hidden="true">
                            <span v-for="day in '一二三四五六日'" :key="day">{{ day }}</span>
                        </div>
                        <div class="dates" role="group" aria-label="選擇日期"
                            @keydown.left.prevent="moveDate($event, -1)" @keydown.right.prevent="moveDate($event, 1)"
                            @keydown.up.prevent="moveDate($event, -7)" @keydown.down.prevent="moveDate($event, 7)">
                            <button v-for="day in days" :key="day.number"
                                :style="day.number === 1 ? { gridColumnStart: firstColumn + 1 } : null"
                                :aria-pressed="day.number === selectedNumber"
                                :tabindex="day.number === selectedNumber ? 0 : -1"
                                :aria-label="day.date + day.weekday + (day.isClosed ? '全日休診' : day.isExtra ? '補診' : '')"
                                :class="{ closed: day.isClosed }" @click="selectedNumber = day.number">
                                {{ day.number }}<i v-if="day.isExtra" class="bi bi-circle-fill" aria-hidden="true"></i>
                            </button>
                        </div>
                    </div>

                    <div class="results">
                        <div class="result-title">
                            <h2 aria-live="polite">{{ month }} 月 {{ selectedNumber }} 日 <span>{{ selectedDay.weekday }}</span></h2>
                            <img :src="pets" alt="" class="schedule-pets">
                        </div>
                        <div class="day-toolbar">
                            <strong>{{ dayHours }}</strong>
                            <div class="day-nav">
                                <button :disabled="selectedNumber === 1" @click="selectedNumber--">
                                    <i class="bi bi-chevron-left" aria-hidden="true"></i>前一日
                                </button>
                                <button :disabled="selectedNumber === days.length" @click="selectedNumber++">
                                    後一日<i class="bi bi-chevron-right" aria-hidden="true"></i>
                                </button>
                            </div>
                        </div>
                        <div v-for="(period, index) in periods" :key="period.label" class="session">
                            <h3><i class="bi" :class="period.icon" aria-hidden="true"></i>{{ period.label }}</h3>
                            <div class="roster">
                                <span v-if="!selectedDay.shifts[index].length">休診</span>
                                <button v-for="doctor in selectedDay.shifts[index]" :key="doctor.name"
                                    :aria-label="doctor.name + (doctor.leave ? ' ' + doctor.leave + ' 休診' : '') + '，查看醫師班表'"
                                    @click="switchView(selectedDay, doctor.name)">
                                    {{ doctor.name }}
                                    <small v-if="doctor.leave" class="leave-time">{{ doctor.leave }} 休診</small>
                                </button>
                            </div>
                        </div>
                    </div>
                </template>
            </section>
            <div class="schedule-footnote">
                <p v-if="byDoctor">橘色標示為該醫師的休診時段，其餘排班時間照常看診。</p>
                <p v-else>醫師姓名旁標示的時間為該醫師休診時段，其餘排班時間照常看診。</p>
                <p>班表如有臨時異動，請於來院前電話確認。實際門診仍以院內公告與電話確認為準。</p>
            </div>
        </div>
    </main>
</template>

<style scoped src="./doctor-schedule.css"></style>
