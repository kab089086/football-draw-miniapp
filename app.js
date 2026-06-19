App({
  globalData: {
    storageKey: 'football_events'
  },

  onLaunch: function () {
    // 第一次打开小程序时，先准备一个本地赛事列表。
    var events = wx.getStorageSync(this.globalData.storageKey)
    if (!Array.isArray(events)) {
      wx.setStorageSync(this.globalData.storageKey, [])
    }
  },

  getEvents: function () {
    var events = wx.getStorageSync(this.globalData.storageKey)
    return Array.isArray(events) ? events : []
  },

  saveEvents: function (events) {
    wx.setStorageSync(this.globalData.storageKey, events || [])
  },

  getEventById: function (eventId) {
    var events = this.getEvents()
    for (var i = 0; i < events.length; i++) {
      if (events[i].id === eventId) {
        return events[i]
      }
    }
    return null
  },

  saveEvent: function (event) {
    var events = this.getEvents()
    var hasSaved = false

    for (var i = 0; i < events.length; i++) {
      if (events[i].id === event.id) {
        events[i] = event
        hasSaved = true
        break
      }
    }

    if (!hasSaved) {
      events.unshift(event)
    }

    this.saveEvents(events)
  },

  deleteEvent: function (eventId) {
    var events = this.getEvents()
    var newEvents = []

    for (var i = 0; i < events.length; i++) {
      if (events[i].id !== eventId) {
        newEvents.push(events[i])
      }
    }

    this.saveEvents(newEvents)
  }
})
