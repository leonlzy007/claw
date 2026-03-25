// pages/history/history.js
Page({
  data: {
    totalDuration: 0,
    totalTimes: 0,
    totalDays: 0,
    currentMonth: '',
    calendarYear: 0,
    calendarMonth: 0,
    weekDays: ['日', '一', '二', '三', '四', '五', '六'],
    calendarDays: [],
    recentRecords: []
  },

  onLoad() {
    const now = new Date()
    this.setData({
      calendarYear: now.getFullYear(),
      calendarMonth: now.getMonth() + 1
    })
    this.loadStats()
    this.loadCalendar()
    this.loadRecentRecords()
  },

  onShow() {
    this.loadStats()
    this.loadCalendar()
    this.loadRecentRecords()
  },

  // 加载统计数据
  loadStats() {
    const records = wx.getStorageSync('trainingRecords') || []

    const totalDuration = records.reduce((sum, record) => sum + record.duration, 0)
    const totalTimes = records.reduce((sum, record) => sum + record.cycles, 0)
    const dates = [...new Set(records.map(record => record.date))]
    const totalDays = dates.length

    this.setData({
      totalDuration,
      totalTimes,
      totalDays
    })
  },

  // 上个月
  prevMonth() {
    let year = this.data.calendarYear
    let month = this.data.calendarMonth - 1
    if (month < 1) {
      month = 12
      year--
    }
    this.setData({ calendarYear: year, calendarMonth: month })
    this.loadCalendar()
  },

  // 下个月
  nextMonth() {
    let year = this.data.calendarYear
    let month = this.data.calendarMonth + 1
    if (month > 12) {
      month = 1
      year++
    }
    this.setData({ calendarYear: year, calendarMonth: month })
    this.loadCalendar()
  },

  // 加载日历
  loadCalendar() {
    const year = this.data.calendarYear
    const month = this.data.calendarMonth

    const firstDay = new Date(year, month - 1, 1)
    const lastDay = new Date(year, month, 0)
    const daysInMonth = lastDay.getDate()
    const startDayOfWeek = firstDay.getDay()

    const calendarDays = []
    const records = wx.getStorageSync('trainingRecords') || []
    const trainingDates = records.map(r => r.date)
    const today = this.getToday()

    for (let i = 0; i < startDayOfWeek; i++) {
      calendarDays.push({
        day: '',
        date: '',
        hasTraining: false,
        isToday: false
      })
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const date = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
      calendarDays.push({
        day,
        date,
        hasTraining: trainingDates.includes(date),
        isToday: date === today
      })
    }

    this.setData({
      currentMonth: `${year}年${month}月`,
      calendarDays
    })
  },

  // 加载最近记录
  loadRecentRecords() {
    const records = wx.getStorageSync('trainingRecords') || []

    const sortedRecords = records
      .sort((a, b) => b.completedAt - a.completedAt)
      .slice(0, 10)

    this.setData({
      recentRecords: sortedRecords
    })
  },

  // 查看全部记录
  viewAllRecords() {
    wx.navigateTo({
      url: '/pages/records/records'
    })
  },

  // 查看记录详情
  viewRecordDetail(e) {
    const id = e.currentTarget.dataset.id
    const record = this.data.recentRecords.find(r => r.id === id)

    wx.showModal({
      title: record.trainingName,
      content: `日期: ${record.date}\n时长: ${record.duration}分钟\n组数: ${record.cycles}组\n收缩时间: ${record.holdTime}秒\n休息时间: ${record.restTime}秒`,
      showCancel: false,
      confirmText: '知道了'
    })
  },

  // 获取今天的日期
  getToday() {
    const now = new Date()
    const year = now.getFullYear()
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const day = String(now.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }
})
