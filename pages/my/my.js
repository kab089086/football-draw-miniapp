var app = getApp()

function getFormatText(eventInfo) {
  return eventInfo.format === 'group' ? '小组赛' : '淘汰赛'
}

function getStatusText(eventInfo) {
  return eventInfo.status === 'drawn' ? '已抽签' : '编辑中'
}

Page({
  data: {
    events: []
  },

  onShow: function () {
    this.loadEvents()
  },

  loadEvents: function () {
    var events = app.getEvents()
    var viewEvents = []

    for (var i = 0; i < events.length; i++) {
      viewEvents.push({
        id: events[i].id,
        name: events[i].name,
        status: events[i].status,
        statusText: getStatusText(events[i]),
        formatText: getFormatText(events[i]),
        teamCount: (events[i].teams || []).length,
        updatedAt: events[i].updatedAt
      })
    }

    this.setData({
      events: viewEvents
    })
  },

  goCreate: function () {
    wx.navigateTo({
      url: '/pages/create/create'
    })
  },

  openEvent: function (event) {
    var eventId = event.currentTarget.dataset.id
    var eventInfo = app.getEventById(eventId)

    if (!eventInfo) {
      wx.showToast({
        title: '赛事不存在',
        icon: 'none'
      })
      return
    }

    if (eventInfo.status === 'drawn') {
      wx.navigateTo({
        url: '/pages/result/result?eventId=' + eventId
      })
    } else {
      wx.navigateTo({
        url: '/pages/teams/teams?eventId=' + eventId
      })
    }
  },

  goTeams: function (event) {
    wx.navigateTo({
      url: '/pages/teams/teams?eventId=' + event.currentTarget.dataset.id
    })
  },

  goResult: function (event) {
    wx.navigateTo({
      url: '/pages/result/result?eventId=' + event.currentTarget.dataset.id
    })
  },

  deleteEvent: function (event) {
    var eventId = event.currentTarget.dataset.id
    var that = this

    wx.showModal({
      title: '删除赛事',
      content: '确定删除这个赛事吗？',
      success: function (res) {
        if (res.confirm) {
          app.deleteEvent(eventId)
          that.loadEvents()
        }
      }
    })
  }
})
