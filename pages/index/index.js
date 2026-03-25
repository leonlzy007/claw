// pages/index/index.js
const app = getApp()

Page({
  data: {
    todayDate: '',
    todayDuration: 0,
    todayTimes: 0,
    trainings: [
      {
        id: 1,
        name: '基础训练',
        duration: 5, // 5分钟：30组×(5+5)秒 ÷ 60 = 5分钟
        level: '初级',
        icon: '/images/training-1.png',
        cycles: 30,
        holdTime: 5,
        restTime: 5,
        description: '适合初学者的标准训练',
        intensity: 1,
        warmUp: [
          { action: '准备', duration: 10 },
          { action: '深呼吸', duration: 5 },
          { action: '轻微收缩尝试', duration: 5 }
        ],
        plan: '30组循环,收缩5秒,放松5秒'
      },
      {
        id: 2,
        name: '进阶训练',
        duration: 8, // 8分钟：24组×(10+10)秒 ÷ 60 = 8分钟
        level: '中级',
        icon: '/images/training-2.png',
        cycles: 24,
        holdTime: 10,
        restTime: 10,
        description: '提升力量与耐力',
        intensity: 2,
        warmUp: [
          { action: '准备', duration: 15 },
          { action: '深呼吸', duration: 10 },
          { action: '热身收缩', duration: 5 }
        ],
        plan: '24组循环,收缩10秒,放松10秒'
      },
      {
        id: 3,
        name: '强化训练',
        duration: 12, // 12分钟：29组×(15+10)秒 ÷ 60 ≈ 12分钟
        level: '高级',
        icon: '/images/training-3.png',
        cycles: 29,
        holdTime: 15,
        restTime: 10,
        description: '增强PC肌力量与控制',
        intensity: 3,
        warmUp: [
          { action: '准备', duration: 20 },
          { action: '深呼吸', duration: 15 },
          { action: '深度热身', duration: 10 }
        ],
        plan: '29组循环,收缩15秒,放松10秒'
      },
      {
        id: 4,
        name: '专家训练',
        duration: 15, // 15分钟：36组×(15+10)秒 ÷ 60 = 15分钟
        level: '专家',
        icon: '/images/training-4.png',
        cycles: 36,
        holdTime: 15,
        restTime: 10,
        description: '挑战极限,追求完美控制',
        intensity: 4,
        warmUp: [
          { action: '完全准备', duration: 25 },
          { action: '深度呼吸', duration: 20 },
          { action: '全面热身', duration: 15 }
        ],
        plan: '36组循环,收缩15秒,放松10秒'
      }
    ],
    guides: [
      {
        id: 1,
        title: '什么是PC肌',
        desc: '了解PC肌的基本知识'
      },
      {
        id: 2,
        title: '如何找到PC肌',
        desc: '定位PC肌的方法'
      },
      {
        id: 3,
        title: '训练注意事项',
        desc: '训练时的正确方法'
      }
    ],
    totalDays: 0,
    totalDuration: 0,
    totalTimes: 0,
    recommendId: 1,
    recommendTip: null
  },

  onLoad() {
    this.initData()
    this.loadTodayData()
    this.loadTotalData()
  },

  onShow() {
    this.loadTodayData()
    this.loadTotalData()
    this.updateRecommendation()
  },

  // 更新新手引导推荐
  updateRecommendation() {
    const totalDays = this.data.totalDays
    const todayTimes = this.data.todayTimes
    let recommendId = 1
    let recommendTip = null

    if (totalDays === 0 && todayTimes === 0) {
      recommendId = 1
      recommendTip = {
        icon: '🌟',
        title: '新手推荐：基础训练',
        desc: '初学者建议从基础训练开始，每天5分钟，逐步建立PC肌力量'
      }
    } else if (totalDays < 7) {
      recommendId = 2
      recommendTip = {
        icon: '💪',
        title: '进阶挑战',
        desc: `已坚持${totalDays}天，试试进阶训练，提升力量与耐力`
      }
    } else if (totalDays < 30) {
      recommendId = 3
      recommendTip = {
        icon: '🔥',
        title: '持续强化',
        desc: `已坚持${totalDays}天，强化训练可以增强PC肌控制力`
      }
    } else {
      recommendId = 4
      recommendTip = {
        icon: '🏆',
        title: '高手之路',
        desc: `坚持${totalDays}天！专家训练等你挑战`
      }
    }

    this.setData({ recommendId, recommendTip })
  },

  // 初始化数据
  initData() {
    const now = new Date()
    const month = now.getMonth() + 1
    const day = now.getDate()
    const weekDays = ['日', '一', '二', '三', '四', '五', '六']
    const weekDay = weekDays[now.getDay()]

    this.setData({
      todayDate: `${month}月${day}日 星期${weekDay}`
    })
  },

  // 加载今日数据
  loadTodayData() {
    const today = this.getToday()
    const todayRecords = wx.getStorageSync('trainingRecords') || []
    const todayData = todayRecords.filter(record => record.date === today)

    const todayDuration = todayData.reduce((sum, record) => sum + record.duration, 0)
    const todayTimes = todayData.reduce((sum, record) => sum + record.cycles, 0)

    this.setData({
      todayDuration,
      todayTimes
    })
  },

  // 加载总数据
  loadTotalData() {
    const records = wx.getStorageSync('trainingRecords') || []
    const totalDuration = records.reduce((sum, record) => sum + record.duration, 0)
    const totalTimes = records.reduce((sum, record) => sum + record.cycles, 0)

    // 计算坚持天数
    const dates = [...new Set(records.map(record => record.date))]
    const totalDays = dates.length

    this.setData({
      totalDays,
      totalDuration,
      totalTimes
    })
  },

  // 获取今天的日期字符串
  getToday() {
    const now = new Date()
    const year = now.getFullYear()
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const day = String(now.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  },

  // 开始训练
  startTraining(e) {
    const id = e.currentTarget.dataset.id
    const training = this.data.trainings.find(t => t.id === id)

    // 显示加载状态
    wx.showLoading({
      title: '加载训练...',
      mask: true
    })

    // 验证训练数据
    if (!training) {
      wx.hideLoading()
      wx.showToast({
        title: '训练数据错误',
        icon: 'error',
        duration: 2000
      })
      return
    }

    // 构建URL参数
    const params = {
      id: id,
      name: encodeURIComponent(training.name),
      duration: training.duration,
      cycles: training.cycles,
      holdTime: training.holdTime,
      restTime: training.restTime
    }

    // 生成URL
    const url = `/pages/training/training?id=${params.id}&name=${params.name}&duration=${params.duration}&cycles=${params.cycles}&holdTime=${params.holdTime}&restTime=${params.restTime}`

    // 先设置参数到全局数据，再跳转，避免 onShow 先于参数设置执行
    const app = getApp()
    app.globalData.trainingParams = params
    console.log('已设置训练参数到全局数据:', params)

    // 跳转到训练页面 - 使用 switchTab 因为 training 在 tabBar 中
    wx.switchTab({
      url: '/pages/training/training',
      success: () => {
        wx.hideLoading()
        console.log('成功跳转到训练页面:', training.name)
      },
      fail: (err) => {
        wx.hideLoading()
        console.error('跳转失败:', err)
        wx.showToast({
          title: '跳转失败',
          icon: 'error',
          duration: 2000
        })
      }
    })
  },

  // 打开指南
  openGuide(e) {
    const id = e.currentTarget.dataset.id
    wx.showModal({
      title: this.data.guides.find(g => g.id === id).title,
      content: this.getGuideContent(id),
      showCancel: false,
      confirmText: '知道了'
    })
  },

  // 获取指南内容
  getGuideContent(id) {
    const contents = {
      1: 'PC肌是骨盆底肌群的简称,位于骨盆底部,呈"U"形。\n\n它可以支撑膀胱、子宫、直肠等器官,并控制尿流和排便。\n\nPC肌对男性和女性的健康都非常重要。',
      2: '最简单的方法是在排尿时尝试中断尿流,此时收缩的肌肉就是PC肌。\n\n或者在憋尿时找到会阴部附近,用力收缩时感觉到的肌肉就是PC肌。',
      3: '1. 训练时要专注于PC肌的收缩,不要使用腹部、臀部或大腿的肌肉\n2. 每次收缩保持5-10秒,然后放松相同时间\n3. 每天训练2-3次,每次5-15分钟\n4. 保持规律训练,持之以恒'
    }
    return contents[id]
  }
})
