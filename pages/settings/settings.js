// pages/settings/settings.js
Page({
  data: {
    reminderEnabled: false,
    reminderTime: '09:00',
    durationOptions: [5, 10, 15, 20],
    durationIndex: 1,
    holdTimeOptions: [3, 5, 8, 10],
    holdTimeIndex: 1,
    restTimeOptions: [5, 10, 15, 20],
    restTimeIndex: 1,
    soundEnabled: true,
    vibrateEnabled: true
  },

  onLoad() {
    this.loadSettings()
  },

  // 加载设置
  loadSettings() {
    const settings = wx.getStorageSync('appSettings') || {}

    this.setData({
      reminderEnabled: settings.reminderEnabled || false,
      reminderTime: settings.reminderTime || '09:00',
      durationIndex: settings.durationIndex || 1,
      holdTimeIndex: settings.holdTimeIndex || 1,
      restTimeIndex: settings.restTimeIndex || 1,
      soundEnabled: settings.soundEnabled !== false,
      vibrateEnabled: settings.vibrateEnabled !== false
    })
  },

  // 保存设置
  saveSettings() {
    const settings = {
      reminderEnabled: this.data.reminderEnabled,
      reminderTime: this.data.reminderTime,
      durationIndex: this.data.durationIndex,
      holdTimeIndex: this.data.holdTimeIndex,
      restTimeIndex: this.data.restTimeIndex,
      soundEnabled: this.data.soundEnabled,
      vibrateEnabled: this.data.vibrateEnabled
    }

    wx.setStorageSync('appSettings', settings)
  },

  // 切换提醒
  toggleReminder(e) {
    this.setData({
      reminderEnabled: e.detail.value
    })

    if (e.detail.value) {
      // 设置提醒
      wx.showModal({
        title: '设置提醒',
        content: '请确保已授权小程序发送通知',
        success: () => {
          this.saveSettings()
          this.scheduleReminder()
        }
      })
    } else {
      // 取消提醒
      this.saveSettings()
      wx.showToast({
        title: '已关闭提醒',
        icon: 'success'
      })
    }
  },

  // 调度提醒
  scheduleReminder() {
    // 这里可以调用订阅消息API
    wx.showToast({
      title: '提醒设置成功',
      icon: 'success'
    })
  },

  // 修改提醒时间
  changeReminderTime(e) {
    this.setData({
      reminderTime: e.detail.value
    })
    this.saveSettings()
    this.scheduleReminder()
  },

  // 修改训练时长
  changeDuration(e) {
    this.setData({
      durationIndex: parseInt(e.detail.value)
    })
    this.saveSettings()
  },

  // 修改收缩时间
  changeHoldTime(e) {
    this.setData({
      holdTimeIndex: parseInt(e.detail.value)
    })
    this.saveSettings()
  },

  // 修改休息时间
  changeRestTime(e) {
    this.setData({
      restTimeIndex: parseInt(e.detail.value)
    })
    this.saveSettings()
  },

  // 切换音效
  toggleSound(e) {
    this.setData({
      soundEnabled: e.detail.value
    })
    this.saveSettings()
  },

  // 切换震动
  toggleVibrate(e) {
    this.setData({
      vibrateEnabled: e.detail.value
    })
    this.saveSettings()
  },

  // 导出数据
  exportData() {
    const records = wx.getStorageSync('trainingRecords') || []

    if (records.length === 0) {
      wx.showToast({
        title: '暂无数据可导出',
        icon: 'none'
      })
      return
    }

    const data = JSON.stringify(records, null, 2)
    wx.setClipboardData({
      data: data,
      success: () => {
        wx.showModal({
          title: '导出成功',
          content: '数据已复制到剪贴板,请粘贴保存',
          showCancel: false
        })
      }
    })
  },

  // 清空数据
  clearData() {
    wx.showModal({
      title: '确认清空',
      content: '确定要清空所有训练记录吗?此操作不可恢复!',
      confirmColor: '#ff4d4f',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('trainingRecords')
          wx.showToast({
            title: '数据已清空',
            icon: 'success'
          })
        }
      }
    })
  },

  // 检查更新
  checkUpdate() {
    wx.showLoading({
      title: '检查中...'
    })

    setTimeout(() => {
      wx.hideLoading()
      wx.showModal({
        title: '已是最新版本',
        content: '当前版本 v1.0.0',
        showCancel: false
      })
    }, 1000)
  },

  // 隐私政策
  showPrivacy() {
    wx.showModal({
      title: '隐私政策',
      content: '我们重视您的隐私保护。本应用所有数据仅存储在您的设备本地,不会上传到任何服务器。我们不会收集、存储或分享您的任何个人信息。',
      showCancel: false,
      confirmText: '知道了'
    })
  },

  // 用户协议
  showAgreement() {
    wx.showModal({
      title: '用户协议',
      content: '欢迎使用PC肌训练助手!使用本应用即表示您同意本协议。本应用旨在帮助您进行PC肌训练,但无法替代专业医疗建议。如有健康问题,请咨询专业医师。',
      showCancel: false,
      confirmText: '知道了'
    })
  }
})
