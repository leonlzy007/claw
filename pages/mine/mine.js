// pages/mine/mine.js
const app = getApp()

Page({
  data: {
    achievements: [
      {
        id: 1,
        name: '初出茅庐',
        desc: '完成第一次训练',
        icon: '🌱',
        points: 10,
        progress: 0,
        unlocked: false,
        badgeColor: '#4CAF50'
      },
      {
        id: 2,
        name: '坚持不懈',
        desc: '连续训练7天',
        icon: '🔥',
        points: 30,
        progress: 0,
        unlocked: false,
        badgeColor: '#FF9800'
      },
      {
        id: 3,
        name: '训练达人',
        desc: '累计训练30天',
        icon: '💪',
        points: 50,
        progress: 0,
        unlocked: false,
        badgeColor: '#2196F3'
      },
      {
        id: 4,
        name: '持之以恒',
        desc: '累计训练100次',
        icon: '🏆',
        points: 100,
        progress: 0,
        unlocked: false,
        badgeColor: '#9C27B0'
      },
      {
        id: 5,
        name: '力量觉醒',
        desc: '完成所有训练级别',
        icon: '⚡',
        points: 150,
        progress: 0,
        unlocked: false,
        badgeColor: '#FF5722'
      },
      {
        id: 6,
        name: '健康大使',
        desc: '连续训练30天',
        icon: '👑',
        points: 200,
        progress: 0,
        unlocked: false,
        badgeColor: '#FFC107'
      },
      {
        id: 7,
        name: '完美掌控',
        desc: '100%准确完成训练',
        icon: '🎯',
        points: 80,
        progress: 0,
        unlocked: false,
        badgeColor: '#00BCD4'
      },
      {
        id: 8,
        name: '训练之神',
        desc: '总时长超过1000分钟',
        icon: '🌟',
        points: 250,
        progress: 0,
        unlocked: false,
        badgeColor: '#E91E63'
      }
    ],
    totalPoints: 0,
    unlockedCount: 0,
    userLevel: 1,
    previousUnlockedIds: []
  },

  onLoad() {
    this.loadPreviousUnlocked()
    this.checkAchievements()
  },

  onShow() {
    this.checkAchievements()
  },

  // 记录之前已解锁的成就
  loadPreviousUnlocked() {
    const saved = wx.getStorageSync('unlockedAchievementIds') || []
    this.setData({ previousUnlockedIds: saved })
  },

  // 检查成就
  checkAchievements() {
    const records = wx.getStorageSync('trainingRecords') || []

    // 计算各项指标
    const totalTimes = records.length
    const dates = [...new Set(records.map(r => r.date))]
    const totalDays = dates.length
    const totalDuration = records.reduce((sum, record) => sum + record.duration, 0)
    
    // 计算训练级别完成情况
    const completedLevels = [...new Set(records.map(r => r.trainingId))]
    const allLevelsCompleted = completedLevels.length >= 5 // 有5个训练级别

    // 计算连续训练天数
    const today = new Date()
    let consecutiveDays = 0
    let currentDate = new Date(today)

    for (let i = 0; i < 365; i++) {
      const dateStr = this.formatDate(currentDate)
      if (dates.includes(dateStr)) {
        consecutiveDays++
      } else {
        break
      }
      currentDate.setDate(currentDate.getDate() - 1)
    }

    // 更新成就状态
    let totalPoints = 0
    let unlockedCount = 0
    
    const achievements = this.data.achievements.map(achievement => {
      let progress = 0
      let unlocked = false

      switch (achievement.id) {
        case 1: // 完成第一次训练
          unlocked = totalTimes >= 1
          progress = Math.min(100, totalTimes * 100)
          break
        case 2: // 连续训练7天
          unlocked = consecutiveDays >= 7
          progress = Math.min(100, Math.floor(consecutiveDays / 7 * 100))
          break
        case 3: // 累计训练30天
          unlocked = totalDays >= 30
          progress = Math.min(100, Math.floor(totalDays / 30 * 100))
          break
        case 4: // 累计训练100次
          unlocked = totalTimes >= 100
          progress = Math.min(100, Math.floor(totalTimes / 100 * 100))
          break
        case 5: // 完成所有训练级别
          unlocked = allLevelsCompleted
          progress = allLevelsCompleted ? 100 : Math.floor(completedLevels.length / 5 * 100)
          break
        case 6: // 连续训练30天
          unlocked = consecutiveDays >= 30
          progress = Math.min(100, Math.floor(consecutiveDays / 30 * 100))
          break
        case 7: // 100%准确完成训练 (简化逻辑)
          const perfectRecords = records.filter(r => r.duration > 0).length
          unlocked = perfectRecords >= 50
          progress = Math.min(100, Math.floor(perfectRecords / 50 * 100))
          break
        case 8: // 总时长超过1000分钟
          unlocked = totalDuration >= 1000
          progress = Math.min(100, Math.floor(totalDuration / 1000 * 100))
          break
      }

      // 计算积分
      if (unlocked) {
        totalPoints += achievement.points
        unlockedCount++
      }

      return {
        ...achievement,
        progress,
        unlocked
      }
    })

    // 计算用户等级 (每100积分升一级)
    const userLevel = Math.max(1, Math.floor(totalPoints / 100) + 1)

    // 检查新解锁的成就
    const newlyUnlocked = achievements.filter(a => a.unlocked && !this.data.previousUnlockedIds.includes(a.id))

    this.setData({
      achievements,
      totalPoints,
      unlockedCount,
      userLevel
    })

    // 保存已解锁成就ID
    const unlockedIds = achievements.filter(a => a.unlocked).map(a => a.id)
    wx.setStorageSync('unlockedAchievementIds', unlockedIds)

    // 弹出解锁通知
    if (newlyUnlocked.length > 0) {
      setTimeout(() => {
        this.showUnlockNotification(newlyUnlocked[0])
      }, 500)
    }
  },

  // 显示成就解锁弹窗
  showUnlockNotification(achievement) {
    wx.showModal({
      title: '🎉 成就解锁！',
      content: '恭喜你解锁了「' + achievement.name + '」\n' + achievement.desc + '\n+' + achievement.points + ' 积分',
      showCancel: false,
      confirmText: '太棒了！',
      confirmColor: '#ff6b35'
    })
  },

  // 导航
  navigateTo(e) {
    const url = e.currentTarget.dataset.url
    wx.navigateTo({
      url
    })
  },

  // 显示指南
  showGuide() {
    wx.showModal({
      title: '使用指南',
      content: '1. 在首页选择训练计划\n2. 点击进入训练页面\n3. 按照提示进行PC肌收缩和放松\n4. 完成训练后查看记录\n5. 坚持每日训练,增强PC肌力量',
      showCancel: false,
      confirmText: '知道了'
    })
  },

  // 分享
  shareApp() {
    wx.showToast({
      title: '请点击右上角分享',
      icon: 'none',
      duration: 2000
    })
  },

  // 联系我们
  contactUs() {
    wx.showModal({
      title: '联系我们',
      content: '如有问题或建议,请发送邮件至: example@email.com',
      showCancel: false,
      confirmText: '知道了'
    })
  },

  // 关于我们
  aboutUs() {
    wx.showModal({
      title: '关于我们',
      content: 'PC肌训练是一款专业的健康训练小程序,帮助您增强PC肌力量,改善身体健康。坚持训练,收获健康!',
      showCancel: false,
      confirmText: '知道了'
    })
  },

  // 分享配置
  onShareAppMessage() {
    return {
      title: 'PC肌训练助手',
      path: '/pages/index/index',
      imageUrl: '/images/share.jpg'
    }
  },

  // 格式化日期
  formatDate(date) {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }
})
