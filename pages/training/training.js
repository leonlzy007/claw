// pages/training/training.js
const innerAudioContext = wx.createInnerAudioContext()
let ttsManager = null

// 收缩和休息音频播放器
const tightenAudio = wx.createInnerAudioContext()
const relaxAudio = wx.createInnerAudioContext()

Page({
  data: {
    status: 'ready', // ready, holding, resting, paused, completed
    statusText: '准备开始',
    currentTime: '00:00',
    currentCycle: 0,
    totalCycles: 0,
    totalDuration: 0,
    holdTime: 0,
    restTime: 0,
    trainingName: '',
    timer: null,
    timeRemaining: 0,
    progressPercent: 0,
    tipTitle: '训练准备',
    tipContent: '深呼吸,放松身体,准备开始PC肌训练。每次收缩保持几秒钟,然后放松相同时间。',
    voiceEnabled: true,
    gentleVoiceEnabled: true, // 温柔女声开关
    intensity: 1,
    intensityText: '初级',
    canvasContext: null,
    showBreathingGuide: false,
    breathingText: '吸气',
    breathingCount: 0,
    keepScreenOn: true
  },

  onLoad(options) {
    // 初始化画布
    this.initCanvas()
    
    // 初始化温柔女声音频系统
    this.initGentleAudioSystem()
    
    // 初始化训练音频
    this.initTrainingAudio()
    
    // 检查是否有URL参数（直接访问时可能有）
    this.loadTrainingFromOptions(options)
  },

  onShow() {
    // 每次页面显示时检查全局数据中的训练参数
    this.loadTrainingFromGlobalData()
  },

  onReady() {
    // 绘制初始进度条
    this.drawProgressCircle(0)
    
    // 设置屏幕常亮
    this.setKeepScreenOn()
  },

  // 从URL参数加载训练
  loadTrainingFromOptions(options) {
    const {
      id,
      name,
      duration,
      cycles,
      holdTime,
      restTime
    } = options

    // 如果没有参数，直接返回
    if (!id) return

    this.setupTraining({
      id: parseInt(id),
      name: decodeURIComponent(name || ''),
      duration: parseInt(duration),
      cycles: parseInt(cycles),
      holdTime: parseInt(holdTime),
      restTime: parseInt(restTime)
    })
  },

  // 从全局数据加载训练
  loadTrainingFromGlobalData() {
    const app = getApp()
    const params = app.globalData.trainingParams

    if (!params) return

    // 如果正在训练中，不加载新参数
    if (this.data.status !== 'ready' && this.data.status !== 'completed') return

    console.log('从全局数据加载训练参数:', params)
    this.clearTimer()
    this.stopBreathingGuide()
    this.stopTrainingAudio()
    this.setupTraining({
      id: parseInt(params.id),
      name: decodeURIComponent(params.name || ''),
      duration: parseInt(params.duration),
      cycles: parseInt(params.cycles),
      holdTime: parseInt(params.holdTime),
      restTime: parseInt(params.restTime)
    })

    // 重置为准备状态
    this.setData({
      status: 'ready',
      currentCycle: 0,
      statusText: '准备开始',
      progressPercent: 0,
      tipTitle: '训练准备',
      tipContent: '深呼吸,放松身体,准备开始PC肌训练。每次收缩保持几秒钟,然后放松相同时间。'
    })
    this.drawProgressCircle(0)

    // 清除全局数据，避免重复加载
    app.globalData.trainingParams = null
  },

  // 设置训练参数
  setupTraining(params) {
    const { id, name, duration, cycles, holdTime, restTime } = params

    // 根据训练ID设置强度
    let intensity = 1
    let intensityText = '初级'
    switch(parseInt(id)) {
      case 1:
        intensity = 1
        intensityText = '初级'
        break
      case 2:
        intensity = 2
        intensityText = '中级'
        break
      case 3:
        intensity = 3
        intensityText = '高级'
        break
      case 4:
        intensity = 4
        intensityText = '专家'
        break
    }

    // 设置页面标题为训练名称
    wx.setNavigationBarTitle({
      title: name
    })

    this.setData({
      trainingId: parseInt(id),
      trainingName: name,
      totalDuration: parseInt(duration),
      totalCycles: parseInt(cycles),
      holdTime: parseInt(holdTime),
      restTime: parseInt(restTime),
      currentTime: this.formatTime(parseInt(holdTime)),
      timeRemaining: parseInt(holdTime),
      intensity,
      intensityText
    })

    console.log('训练参数已设置:', { id, name, duration, cycles, holdTime, restTime })
  },

  onUnload() {
    this.clearTimer()
    innerAudioContext.stop()
    tightenAudio.stop()
    relaxAudio.stop()
    this.stopBreathingGuide()
    // 恢复屏幕常亮设置
    this.restoreScreenSettings()
    
    // 停止温柔女声音频
    this.stopGentleAudio()
    ttsManager = null
  },

  // 初始化画布
  initCanvas() {
    const query = wx.createSelectorQuery()
    query.select('#progressCanvas')
      .fields({ node: true, size: true })
      .exec((res) => {
        if (res && res[0]) {
          const canvas = res[0].node
          const ctx = canvas.getContext('2d')
          const dpr = wx.getSystemInfoSync().pixelRatio

          canvas.width = res[0].width * dpr
          canvas.height = res[0].height * dpr
          ctx.scale(dpr, dpr)

          this.setData({
            canvasContext: ctx
          })
        }
      })
  },

  // 绘制圆形进度条
  drawProgressCircle(percent) {
    const ctx = this.data.canvasContext
    if (!ctx) {
      console.log('画布上下文不存在，正在重新初始化...')
      this.initCanvas()
      setTimeout(() => {
        this.drawProgressCircle(percent)
      }, 100)
      return
    }

    const width = 200 // rpx转px
    const height = 200
    const centerX = width / 2
    const centerY = height / 2
    const radius = 90

    // 清除画布
    ctx.clearRect(0, 0, width, height)

    // 绘制背景圆
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI)
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.1)'
    ctx.lineWidth = 8
    ctx.lineCap = 'round'
    ctx.stroke()

    // 绘制进度圆
    const startAngle = -Math.PI / 2
    const endAngle = startAngle + (2 * Math.PI * Math.min(100, Math.max(0, percent)) / 100)

    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, startAngle, endAngle)
    // 根据状态选择颜色
    let strokeColor = '#fff'
    if (this.data.status === 'resting') {
      strokeColor = '#52c41a'
    } else if (this.data.status === 'paused') {
      strokeColor = '#faad14'
    } else if (this.data.status === 'completed') {
      strokeColor = '#52c41a'
    }
    ctx.strokeStyle = strokeColor
    ctx.lineWidth = 10
    ctx.lineCap = 'round'
    ctx.stroke()

    this.setData({
      progressPercent: Math.round(Math.min(100, Math.max(0, percent)))
    })
  },

  // 播放语音（集成温柔女声系统）
  playVoice(text) {
    if (!this.data.voiceEnabled) return

    console.log('开始播放语音:', text)
    
    // 根据开关状态选择语音类型
    if (this.data.gentleVoiceEnabled && ttsManager) {
      // 使用温柔女声音频系统
      try {
        if (ttsManager.stop) {
          ttsManager.stop()
        }
        ttsManager.synthesize({
          text: text,
          lang: 'zh_CN',
          voiceType: 0, // 0为女声，1为男声
          volume: 0.8,
          speed: 0.9, // 注意：微信TTS API使用的是speed而不是rate
          success: () => {
            console.log('语音合成成功（温柔女声）:', text)
          },
          fail: (err) => {
            console.log('温柔女声音频失败，使用默认语音:', err)
            this.playDefaultVoice(text)
          }
        })
      } catch (e) {
        console.log('温柔女声音频异常，使用默认语音:', e)
        this.playDefaultVoice(text)
      }
    } else {
      // 使用默认语音
      this.playDefaultVoice(text)
    }
  },
  
  // 播放默认语音（备用方案）
  playDefaultVoice(text) {
    try {
      if (wx.createTTSManager) {
        const defaultTts = wx.createTTSManager()
        if (defaultTts.stop) {
          defaultTts.stop()
        }
        defaultTts.synthesize({
          text: text,
          lang: 'zh_CN',
          voiceType: 0, // 女声
          volume: 0.8,
          speed: 1.0,
          success: () => {
            console.log('默认语音合成成功:', text)
          },
          fail: (err) => {
            console.log('默认语音合成失败:', err)
            this.vibrateFeedback('short')
          }
        })
      } else {
        this.vibrateFeedback('short')
      }
    } catch (e) {
      console.log('播放默认语音异常:', e)
      this.vibrateFeedback('short')
    }
  },

  // 震动反馈
  vibrateFeedback(type = 'short') {
    try {
      if (type === 'short') {
        wx.vibrateShort({
          type: 'light'
        })
      } else if (type === 'long') {
        wx.vibrateLong({
          success: () => {
            console.log('长震动成功')
          }
        })
      } else if (type === 'medium') {
        // 中等震动：短震动两次
        wx.vibrateShort({
          type: 'medium'
        })
        setTimeout(() => {
          wx.vibrateShort({
            type: 'light'
          })
        }, 200)
      }
    } catch (e) {
      console.log('震动功能不可用:', e)
    }
  },

  // 简化语音切换
  toggleVoiceSimple() {
    const newValue = !this.data.voiceEnabled
    this.setData({
      voiceEnabled: newValue
    })

    wx.showToast({
      title: newValue ? '语音提醒已开启' : '语音提醒已关闭',
      icon: 'success',
      duration: 1500
    })
  },

  // 简化温柔女声切换
  toggleGentleVoiceSimple() {
    const newValue = !this.data.gentleVoiceEnabled
    this.setData({
      gentleVoiceEnabled: newValue
    })

    wx.showToast({
      title: newValue ? '温柔女声已开启' : '温柔女声已关闭',
      icon: 'success',
      duration: 1500
    })
  },

  // 简化呼吸指导切换
  toggleBreathingGuideSimple() {
    const newValue = !this.data.showBreathingGuide
    this.setData({
      showBreathingGuide: newValue
    })

    if (newValue) {
      this.startBreathingGuide()
    } else {
      this.stopBreathingGuide()
    }

    wx.showToast({
      title: newValue ? '呼吸指导已开启' : '呼吸指导已关闭',
      icon: 'success',
      duration: 1500
    })
  },

  // 保留原方法兼容性
  toggleVoice(e) {
    this.setData({
      voiceEnabled: e.detail.value
    })

    wx.showToast({
      title: e.detail.value ? '语音提醒已开启' : '语音提醒已关闭',
      icon: 'success',
      duration: 1500
    })
  },

  // 保留原方法兼容性
  toggleBreathingGuide(e) {
    const enabled = e.detail.value
    this.setData({
      showBreathingGuide: enabled
    })

    if (enabled) {
      this.startBreathingGuide()
    } else {
      this.stopBreathingGuide()
    }

    wx.showToast({
      title: enabled ? '呼吸指导已开启' : '呼吸指导已关闭',
      icon: 'success',
      duration: 1500
    })
  },

  // 开始呼吸指导
  startBreathingGuide() {
    this.stopBreathingGuide()
    
    let count = 5
    let isInhale = true
    this.setData({
      breathingText: '呼气',
      breathingCount: count
    })

    this.data.breathingTimer = setInterval(() => {
      count--
      if (count <= 0) {
        isInhale = !isInhale
        count = isInhale ? 5 : 5
        this.setData({
          breathingText: isInhale ? '呼气' : '吸气',
          breathingCount: count
        })
      } else {
        this.setData({
          breathingCount: count
        })
      }
    }, 1000) // 每5秒一个呼吸循环
  },

  // 停止呼吸指导
  stopBreathingGuide() {
    if (this.data.breathingTimer) {
      clearInterval(this.data.breathingTimer)
      this.setData({
        breathingTimer: null
      })
    }
  },

  // 初始化训练音频
  initTrainingAudio() {
    tightenAudio.src = '/audio/shoujin.wav'
    tightenAudio.autoplay = false
    tightenAudio.obeyMuteSwitch = false
    tightenAudio.volume = 1.0

    relaxAudio.src = '/audio/fangsong.wav'
    relaxAudio.autoplay = false
    relaxAudio.obeyMuteSwitch = false
    relaxAudio.volume = 1.0

    console.log('训练音频初始化完成')
  },

  // 播放收缩音频
  playTightenAudio() {
    try {
      tightenAudio.stop()
      tightenAudio.play()
    } catch (e) {
      console.log('播放收缩音频失败:', e)
    }
  },

  // 播放松松音频
  playRelaxAudio() {
    try {
      relaxAudio.stop()
      relaxAudio.play()
    } catch (e) {
      console.log('播放放松音频失败:', e)
    }
  },

  // 停止训练音频
  stopTrainingAudio() {
    try {
      tightenAudio.stop()
      relaxAudio.stop()
    } catch (e) {
      console.log('停止训练音频失败:', e)
    }
  },

  // 开始训练
  startTraining() {
    // 计算实际训练总时长（秒）
    const totalSeconds = this.data.totalCycles * (this.data.holdTime + this.data.restTime)
    const expectedMinutes = this.data.totalDuration
    const actualMinutes = Math.round(totalSeconds / 60)
    
    console.log(`训练时间统计：预期${expectedMinutes}分钟，实际${actualMinutes}分钟，总秒数${totalSeconds}`)
    
    this.setData({
      status: 'holding',
      currentCycle: 1,
      statusText: '收缩',
      timeRemaining: this.data.holdTime,
      totalSeconds: totalSeconds, // 保存实际总秒数用于计算
      totalMinutes: Math.ceil(totalSeconds / 60), // 计算总分钟数
      expectedMinutes: expectedMinutes, // 保存预期分钟数
      actualMinutes: actualMinutes, // 保存实际分钟数
      tipTitle: '收缩PC肌',
      tipContent: '用力收缩PC肌,保持收缩状态。专注于PC肌的发力,不要使用其他肌肉。'
    })

    // 播放温柔女声训练指导
    if (this.data.voiceEnabled) {
      this.playGentleGuide('start_tighten')
    }

    // 播放收缩音频
    this.playTightenAudio()
    
    // 添加震动反馈
    this.vibrateFeedback('medium')

    // 绘制进度
    this.drawProgressCircle(0)

    this.startTimer()
  },

  // 开始计时器
  startTimer() {
    this.clearTimer()

    const phaseTime = this.data.status === 'holding' ? this.data.holdTime : this.data.restTime
    const phaseStartTime = Date.now() - (phaseTime - this.data.timeRemaining) * 1000
    let lastCountdownTime = -1

    this.setData({
      timer: setInterval(() => {
        const phaseElapsed = (Date.now() - phaseStartTime) / 1000
        const timeRemaining = Math.max(0, Math.ceil(phaseTime - phaseElapsed))
        
        // 计算当前阶段的完成百分比（基于单个阶段）
        const phasePercent = Math.min(100, (phaseElapsed / phaseTime) * 100)

        this.setData({
          timeRemaining,
          currentTime: this.formatTime(timeRemaining)
        })

        // 更新进度条（基于单个阶段）
        this.drawProgressCircle(phasePercent)

        // 倒计时语音提醒（使用温柔女声）
        if (this.data.voiceEnabled && timeRemaining <= 3 && timeRemaining !== lastCountdownTime) {
          lastCountdownTime = timeRemaining
          if (timeRemaining > 0) {
            this.playGentleGuide(`${timeRemaining}`)
          }
        }
        
        // 同步训练音频指导
        this.syncTrainingAudioGuide()

        // 时间到 - 使用更精确的判断
        if (phaseElapsed >= phaseTime - 0.05) {
          this.handleTimerComplete()
        }
      }, 100) // 使用100ms间隔以提高计时精度
    })
  },

  // 清除计时器
  clearTimer() {
    if (this.data.timer) {
      clearInterval(this.data.timer)
      this.setData({
        timer: null
      })
    }
  },

  // 计时器完成处理
  handleTimerComplete() {
    if (this.data.status === 'holding') {
      // 收缩完成,进入休息
      this.setData({
        status: 'resting',
        statusText: '休息',
        timeRemaining: this.data.restTime,
        currentTime: this.formatTime(this.data.restTime),
        tipTitle: '放松休息',
        tipContent: '完全放松PC肌,让肌肉得到充分休息。深呼吸,准备下一组训练。'
      })

      // 播放温柔女声放松指导
      if (this.data.voiceEnabled) {
        this.playGentleGuide('relax')
      }

      // 播放松松音频
      this.playRelaxAudio()

      // 重置进度
      this.drawProgressCircle(0)

      this.startTimer()
    } else if (this.data.status === 'resting') {
      // 休息完成,开始下一组
      const nextCycle = this.data.currentCycle + 1

      // 检查是否还有下一组
      if (nextCycle <= this.data.totalCycles) {
        this.setData({
          status: 'holding',
          currentCycle: nextCycle,
          statusText: '收缩',
          timeRemaining: this.data.holdTime,
          currentTime: this.formatTime(this.data.holdTime),
          tipTitle: '收缩PC肌',
          tipContent: '用力收缩PC肌,保持收缩状态。专注于PC肌的发力,不要使用其他肌肉。'
        })

        // 播放温柔女声收紧指导
        if (this.data.voiceEnabled) {
          this.playGentleGuide('tighten')
        }

        // 播放收缩音频
        this.playTightenAudio()

        // 重置进度
        this.drawProgressCircle(0)

        this.startTimer()
      } else {
        // 所有组数已完成
        this.completeTraining()
      }
    }
  },

  // 暂停训练
  pauseTraining() {
    this.clearTimer()
    this.setData({
      status: 'paused',
      statusText: '已暂停',
      tipTitle: '训练暂停',
      tipContent: '训练已暂停,点击"继续"按钮恢复训练。'
    })
  },

  // 继续训练
  resumeTraining() {
    if (this.data.currentCycle === 0) {
      this.startTraining()
    } else {
      const status = this.data.timeRemaining === this.data.holdTime ? 'resting' : 'holding'
      this.setData({
        status,
        tipTitle: status === 'holding' ? '收缩PC肌' : '放松休息',
        tipContent: status === 'holding' ?
          '用力收缩PC肌,保持收缩状态。专注于PC肌的发力,不要使用其他肌肉。' :
          '完全放松PC肌,让肌肉得到充分休息。深呼吸,准备下一组训练。'
      })

      if (this.data.voiceEnabled) {
        this.playGentleGuide(status === 'holding' ? 'tighten' : 'relax')
      }
      this.startTimer()
    }
  },

  // 跳过当前收缩
  skipCurrent() {
    this.clearTimer()
    if (this.data.currentCycle < this.data.totalCycles) {
      this.setData({
        status: 'resting',
        statusText: '休息',
        timeRemaining: this.data.restTime,
        currentTime: this.formatTime(this.data.restTime),
        tipTitle: '放松休息',
        tipContent: '完全放松PC肌,让肌肉得到充分休息。深呼吸,准备下一组训练。'
      })

      if (this.data.voiceEnabled) {
        this.playGentleGuide('跳过收缩')
      }
      this.drawProgressCircle(0)

      this.startTimer()
    } else {
      this.completeTraining()
    }
  },

  // 跳过休息
  skipRest() {
    this.clearTimer()
    const nextCycle = this.data.currentCycle + 1
    if (nextCycle <= this.data.totalCycles) {
      this.setData({
        status: 'holding',
        currentCycle: nextCycle,
        statusText: '收缩',
        timeRemaining: this.data.holdTime,
        currentTime: this.formatTime(this.data.holdTime),
        tipTitle: '收缩PC肌',
        tipContent: '用力收缩PC肌,保持收缩状态。专注于PC肌的发力,不要使用其他肌肉。'
      })

      if (this.data.voiceEnabled) {
        this.playGentleGuide('跳过休息')
      }
      this.drawProgressCircle(0)

      this.startTimer()
    } else {
      this.completeTraining()
    }
  },

  // 完成训练
  completeTraining() {
    this.clearTimer()
    this.setData({
      status: 'completed',
      statusText: '完成',
      currentTime: '00:00',
      timeRemaining: 0,
      tipTitle: '训练完成',
      tipContent: '恭喜你完成了本次训练!坚持训练,你会发现PC肌的力量在不断增强。'
    })

    // 绘制完整进度
    this.drawProgressCircle(100)

    // 播放温柔女声训练完成指导
    if (this.data.voiceEnabled) {
      this.playGentleGuide('训练完成')
    }
    
    // 添加完成震动反馈
    this.vibrateFeedback('long')

    // 保存训练记录
    this.saveTrainingRecord()
  },

  // 保存训练记录
  saveTrainingRecord() {
    // 计算实际训练总时长（秒）
    const actualDuration = this.data.totalCycles * (this.data.holdTime + this.data.restTime)
    
    const record = {
      id: Date.now(),
      date: this.getToday(),
      trainingId: this.data.trainingId,
      trainingName: this.data.trainingName,
      duration: Math.ceil(actualDuration / 60), // 转换为分钟
      actualSeconds: actualDuration, // 保存实际秒数
      cycles: this.data.totalCycles,
      holdTime: this.data.holdTime,
      restTime: this.data.restTime,
      completedAt: Date.now()
    }

    const records = wx.getStorageSync('trainingRecords') || []
    records.push(record)
    wx.setStorageSync('trainingRecords', records)
    
    console.log('训练记录已保存:', record)
  },

  // 结束训练
  stopTraining() {
    wx.showModal({
      title: '确认结束',
      content: '确定要结束训练吗?本次训练进度将不会被保存。',
      success: (res) => {
        if (res.confirm) {
          this.clearTimer()
          this.stopBreathingGuide()
          this.stopGentleAudio()
          this.stopTrainingAudio()
          // 重置为未训练状态
          this.setData({
            status: 'ready',
            currentCycle: 0,
            statusText: '准备开始',
            currentTime: '00:00',
            timeRemaining: 0,
            progressPercent: 0,
            tipTitle: '训练准备',
            tipContent: '深呼吸,放松身体,准备开始PC肌训练。每次收缩保持几秒钟,然后放松相同时间。'
          })
          this.drawProgressCircle(0)
          wx.setNavigationBarTitle({ title: '训练' })
          wx.switchTab({ url: '/pages/index/index' })
        }
      }
    })
  },

  // 查看记录
  // 再次训练
  retrain() {
    // 重置训练状态
    this.setData({
      status: 'ready',
      currentCycle: 0,
      statusText: '准备开始',
      currentTime: this.formatTime(this.data.holdTime),
      timeRemaining: this.data.holdTime,
      tipTitle: '准备开始训练',
      tipContent: '点击"开始训练"按钮开始训练。保持专注，感受PC肌的收缩与放松。',
      progressPercent: 0
    })

    // 绘制初始进度
    this.drawProgressCircle(0)

    // 播放提示音
    if (this.data.voiceEnabled) {
      this.playGentleGuide('准备开始训练')
    }

    wx.showToast({
      title: '可以开始新的训练了',
      icon: 'success',
      duration: 2000
    })
  },

  // 返回主页
  goBack() {
    wx.switchTab({
      url: '/pages/index/index'
    })
  },

  // 格式化时间
  formatTime(seconds) {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  },

  // 获取今天的日期
  getToday() {
    const now = new Date()
    const year = now.getFullYear()
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const day = String(now.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  },

  // 初始化温柔女声音频系统
  initGentleAudioSystem() {
    try {
      if (wx.createTTSManager) {
        ttsManager = wx.createTTSManager()
        console.log('温柔女声音频系统初始化成功')
        
        // 测试语音功能
        setTimeout(() => {
          if (ttsManager) {
            console.log('语音系统准备就绪')
          }
        }, 100)
      } else {
        console.log('温柔女声音频系统不可用，使用备用语音方案')
      }
    } catch (e) {
      console.log('初始化音频系统失败:', e)
      // 尝试备用方案
      this.initBackupAudioSystem()
    }
  },
  
  // 初始化备用音频系统
  initBackupAudioSystem() {
    console.log('尝试初始化备用音频系统')
    // 使用wx.createInnerAudioContext播放预录语音
    try {
      innerAudioContext.autoplay = false
      innerAudioContext.obeyMuteSwitch = false
      innerAudioContext.loop = false
      console.log('备用音频系统初始化完成')
    } catch (e) {
      console.log('备用音频系统也失败:', e)
    }
  },

  // 播放温柔女声音频指导
  playGentleGuide(type) {
    // 检查语音开关和温柔女声开关
    if (!this.data.voiceEnabled) return
    
    let text = ''
    
    switch(type) {
      case 'tighten':
        text = '收紧'
        break
      case 'relax':
        text = '放松'
        break
      case 'start_tighten':
        text = '开始收紧'
        break
      case 'start_relax':
        text = '开始放松'
        break
      case '3':
      case '2':
      case '1':
        text = type // 倒计时数字
        break
      default:
        text = type
    }
    
    // 首先尝试温柔女声
    if (this.data.gentleVoiceEnabled && ttsManager) {
      try {
        if (ttsManager.stop) {
          ttsManager.stop()
        }
        ttsManager.synthesize({
          text: text,
          lang: 'zh_CN',
          voiceType: 0, // 0为女声，1为男声
          volume: 0.8, // 降低音量，更温柔
          speed: 0.9,  // 降低语速，更温柔
          success: () => {
            console.log('温柔女声音频播放成功:', text)
          },
          fail: (err) => {
            console.log('温柔女声音频播放失败:', err)
            // 备用方案：使用默认语音
            this.playDefaultVoice(text)
          }
        })
      } catch (e) {
        console.log('温柔女声音频播放异常:', e)
        // 备用方案：使用默认语音
        this.playDefaultVoice(text)
      }
    } else {
      // 直接使用默认语音
      this.playDefaultVoice(text)
    }
  },

  // 停止温柔女声音频
  stopGentleAudio() {
    if (ttsManager) {
      try {
        ttsManager.stop()
        console.log('温柔女声音频已停止')
      } catch (e) {
        console.log('停止音频失败:', e)
      }
    }
  },

  // 根据训练状态同步播放音频指导
  syncTrainingAudioGuide() {
    if (!this.data.voiceEnabled) return
    
    const { status, timeRemaining, holdTime } = this.data
    
    // 根据不同状态播放相应的音频指导
    switch(status) {
      case 'holding':
        // 收缩状态：开始收缩时播放提示
        if (timeRemaining === holdTime) {
          if (this.data.gentleVoiceEnabled) {
            this.playGentleGuide('start_tighten')
          } else {
            this.playDefaultVoice('开始收紧')
          }
        }
        // 倒计时3秒时播放倒计时
        else if (timeRemaining <= 3 && timeRemaining > 0) {
          if (this.data.gentleVoiceEnabled) {
            this.playGentleGuide(`${timeRemaining}`)
          } else {
            this.playDefaultVoice(`${timeRemaining}`)
          }
        }
        break
        
      case 'resting':
        // 休息状态：开始休息时播放提示
        if (timeRemaining === this.data.restTime) {
          if (this.data.gentleVoiceEnabled) {
            this.playGentleGuide('start_relax')
          } else {
            this.playDefaultVoice('开始放松')
          }
        }
        // 倒计时3秒时播放倒计时
        else if (timeRemaining <= 3 && timeRemaining > 0) {
          if (this.data.gentleVoiceEnabled) {
            this.playGentleGuide(`${timeRemaining}`)
          } else {
            this.playDefaultVoice(`${timeRemaining}`)
          }
        }
        break
        
      case 'paused':
        if (this.data.gentleVoiceEnabled) {
          this.playGentleGuide('训练暂停')
        } else {
          this.playDefaultVoice('训练暂停')
        }
        break
        
      case 'completed':
        if (this.data.gentleVoiceEnabled) {
          this.playGentleGuide('训练完成')
        } else {
          this.playDefaultVoice('训练完成')
        }
        break
    }
  },

  // 设置屏幕常亮
  setKeepScreenOn() {
    try {
      if (wx.setKeepScreenOn) {
        wx.setKeepScreenOn({
          keepScreenOn: true,
          success: () => {
            console.log('屏幕常亮设置成功')
            this.setData({
              keepScreenOn: true
            })
          },
          fail: (err) => {
            console.log('屏幕常亮设置失败:', err)
          }
        })
      }
    } catch (e) {
      console.log('屏幕常亮功能不可用:', e)
    }
  },

  // 恢复屏幕设置
  restoreScreenSettings() {
    try {
      if (wx.setKeepScreenOn && this.data.keepScreenOn) {
        wx.setKeepScreenOn({
          keepScreenOn: false,
          success: () => {
            console.log('屏幕常亮已恢复')
          }
        })
      }
    } catch (e) {
      console.log('恢复屏幕设置失败:', e)
    }
  }
})
