var app = getApp()
var drawUtil = require('../../utils/draw.js')

function pad(number) {
  return number < 10 ? '0' + number : '' + number
}

function formatDate(time) {
  var date = new Date(time)
  return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()) + ' ' + pad(date.getHours()) + ':' + pad(date.getMinutes())
}

Page({
  data: {
    eventId: '',
    eventInfo: null,
    teams: []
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
      teams: eventInfo.teams || []
    })
  },

  startDraw: function () {
    var eventInfo = this.data.eventInfo
    var teams = this.data.teams
    var drawResult = null
    var schedule = []

    if (eventInfo.format === 'group') {
      if (teams.length < 2) {
        wx.showToast({
          title: '至少需要 2 支球队才能抽签',
          icon: 'none'
        })
        return
      }

      if (!eventInfo.groupCount || eventInfo.groupCount < 1) {
        wx.showToast({
          title: '小组数量必须大于等于 1',
          icon: 'none'
        })
        return
      }

      if (!eventInfo.qualifyCount || eventInfo.qualifyCount < 1) {
        wx.showToast({
          title: '每组出线数量必须大于等于 1',
          icon: 'none'
        })
        return
      }

      if (eventInfo.groupCount > teams.length) {
        wx.showToast({
          title: '球队数量不能少于小组数量',
          icon: 'none'
        })
        return
      }

      drawResult = drawUtil.drawGroups(teams, eventInfo.groupCount)
      schedule = drawUtil.generateGroupSchedule(drawResult.groups)
    } else {
      if (teams.length < 2) {
        wx.showToast({
          title: '至少需要 2 支球队才能生成对阵',
          icon: 'none'
        })
        return
      }

      drawResult = drawUtil.drawKnockout(teams)
    }

    eventInfo.drawResult = drawResult
    eventInfo.schedule = schedule
    eventInfo.status = 'drawn'
    eventInfo.updatedAt = formatDate(Date.now())

    app.saveEvent(eventInfo)

    wx.redirectTo({
      url: '/pages/result/result?eventId=' + eventInfo.id
    })
  }
})
