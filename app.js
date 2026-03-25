// app.js
App({
  onLaunch() {
    // 展示本地存储能力
    const logs = wx.getStorageSync('logs') || []
    logs.unshift(Date.now())
    wx.setStorageSync('logs', logs)

    // 登录
    wx.cloud.init({
      env: 'your-env-id'
    })
  },
  globalData: {
    userInfo: null,
    trainingParams: null  // 用于存储跳转的训练参数
  }
})
