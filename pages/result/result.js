var app = getApp()
var config = require('../../utils/config.js')

Page({
  data: {
    eventId: '',
    eventInfo: null,
    isShared: false,
    hasResult: false,
    isGroup: false,
    groups: [],
    matches: [],
    hasSchedule: false,
    serviceToolName: config.serviceToolName,
    footerNotice: config.footerNotice
  },

  onLoad: function (options) {
    wx.showShareMenu({
      withShareTicket: true
    })

    this.setData({
      eventId: options.eventId || ''
    })
    this.loadEvent()
  },

  onShow: function () {
    if (!this.data.isShared && this.data.eventId) {
      this.loadEvent()
    }
  },

  loadEvent: function () {
    var eventInfo = app.getEventById(this.data.eventId)

    if (!eventInfo) {
      wx.showToast({
        title: '赛事不存在',
        icon: 'none'
      })
      return
    }

    this.showEvent(eventInfo, false)
  },

  showEvent: function (eventInfo, isShared) {
    var drawResult = eventInfo.drawResult || {}
    var isGroup = eventInfo.format === 'group'

    this.setData({
      eventInfo: eventInfo,
      isShared: isShared,
      hasResult: !!eventInfo.drawResult,
      isGroup: isGroup,
      groups: isGroup ? (drawResult.groups || []) : [],
      matches: isGroup ? [] : (drawResult.matches || []),
      hasSchedule: isGroup && eventInfo.schedule && eventInfo.schedule.length > 0
    })
  },

  goSchedule: function () {
    wx.navigateTo({
      url: '/pages/schedule/schedule?eventId=' + this.data.eventInfo.id
    })
  },

  goMy: function () {
    wx.navigateTo({
      url: '/pages/my/my'
    })
  },

  restartDraw: function () {
    wx.navigateTo({
      url: '/pages/draw/draw?eventId=' + this.data.eventInfo.id
    })
  },

  showShareTip: function () {
    wx.showModal({
      title: '本地体验版',
      content: config.localShareTip,
      showCancel: false,
      confirmText: '知道了'
    })
  },

  onShareAppMessage: function () {
    return {
      title: config.shareTitle,
      path: '/pages/index/index'
    }
  }
})
