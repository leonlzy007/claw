// pages/records/records.js
Page({
  data: {
    filterType: 'all',
    records: [],
    filteredRecords: []
  },

  onLoad() {
    this.loadRecords()
  },

  onShow() {
    this.loadRecords()
  },

  // 加载记录
  loadRecords() {
    const records = wx.getStorageSync('trainingRecords') || []

    const formattedRecords = records.map(record => {
      const date = new Date(record.completedAt)
      return {
        ...record,
        dateFormatted: this.formatDate(date),
        time: this.formatTime(date)
      }
    }).sort((a, b) => b.completedAt - a.completedAt)

    this.setData({
      records: formattedRecords,
      filteredRecords: formattedRecords
    })
  },

  // 筛选记录
  filterRecords(e) {
    const type = e.currentTarget.dataset.type
    this.setData({
      filterType: type
    })

    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
    const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000)

    let filteredRecords = []

    switch (type) {
      case 'week':
        filteredRecords = this.data.records.filter(record => {
          const recordDate = new Date(record.completedAt)
          return recordDate >= weekAgo
        })
        break
      case 'month':
        filteredRecords = this.data.records.filter(record => {
          const recordDate = new Date(record.completedAt)
          return recordDate >= monthAgo
        })
        break
      default:
        filteredRecords = this.data.records
    }

    this.setData({
      filteredRecords
    })
  },

  // 删除记录
  deleteRecord(e) {
    const id = e.currentTarget.dataset.id

    wx.showModal({
      title: '确认删除',
      content: '确定要删除这条记录吗?',
      success: (res) => {
        if (res.confirm) {
          const records = wx.getStorageSync('trainingRecords') || []
          const newRecords = records.filter(r => r.id !== id)
          wx.setStorageSync('trainingRecords', newRecords)
          this.loadRecords()
          wx.showToast({
            title: '删除成功',
            icon: 'success'
          })
        }
      }
    })
  },

  // 格式化日期
  formatDate(date) {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  },

  // 格式化时间
  formatTime(date) {
    const hours = String(date.getHours()).padStart(2, '0')
    const minutes = String(date.getMinutes()).padStart(2, '0')
    return `${hours}:${minutes}`
  }
})
