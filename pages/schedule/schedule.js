var app = getApp()
var config = require('../../utils/config.js')

Page({
  data: {
    eventId: '',
    eventInfo: null,
    schedule: [],
    hasSchedule: false,
    serviceToolName: config.serviceToolName,
    footerNotice: config.footerNotice
  },

  onLoad: function (options) {
    this.setData({
      eventId: options.eventId || ''
    })
    this.loadEvent()
  },

  onShow: function () {
    if (this.data.eventId) {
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

    this.setData({
      eventInfo: eventInfo,
      schedule: eventInfo.schedule || [],
      hasSchedule: eventInfo.schedule && eventInfo.schedule.length > 0
    })
  }
})
