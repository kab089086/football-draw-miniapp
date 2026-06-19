var app = getApp()

function pad(number) {
  return number < 10 ? '0' + number : '' + number
}

function formatDate(time) {
  var date = new Date(time)
  return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()) + ' ' + pad(date.getHours()) + ':' + pad(date.getMinutes())
}

function cleanText(text) {
  return (text || '').replace(/^\s+|\s+$/g, '')
}

function hasTeam(teams, teamName) {
  for (var i = 0; i < teams.length; i++) {
    if (teams[i] === teamName) {
      return true
    }
  }
  return false
}

Page({
  data: {
    eventId: '',
    eventInfo: null,
    teams: [],
    teamName: '',
    batchText: ''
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

  saveTeams: function (teams) {
    var eventInfo = this.data.eventInfo
    eventInfo.teams = teams
    eventInfo.updatedAt = formatDate(Date.now())
    // 球队名单变化后，旧抽签结果不再可靠，先清空。
    eventInfo.drawResult = null
    eventInfo.schedule = []
    eventInfo.status = 'editing'

    app.saveEvent(eventInfo)

    this.setData({
      eventInfo: eventInfo,
      teams: teams
    })
  },

  onTeamNameInput: function (event) {
    this.setData({
      teamName: event.detail.value
    })
  },

  onBatchInput: function (event) {
    this.setData({
      batchText: event.detail.value
    })
  },

  addTeam: function () {
    var teamName = cleanText(this.data.teamName)
    var teams = this.data.teams.slice()

    if (!teamName) {
      wx.showToast({
        title: '请输入球队名称',
        icon: 'none'
      })
      return
    }

    if (hasTeam(teams, teamName)) {
      wx.showToast({
        title: '球队已存在',
        icon: 'none'
      })
      return
    }

    teams.push(teamName)
    this.saveTeams(teams)

    this.setData({
      teamName: ''
    })
  },

  addBatchTeams: function () {
    var lines = this.data.batchText.split('\n')
    var teams = this.data.teams.slice()
    var addCount = 0

    for (var i = 0; i < lines.length; i++) {
      var teamName = cleanText(lines[i])
      if (teamName && !hasTeam(teams, teamName)) {
        teams.push(teamName)
        addCount++
      }
    }

    if (addCount === 0) {
      wx.showToast({
        title: '没有可添加的球队',
        icon: 'none'
      })
      return
    }

    this.saveTeams(teams)

    this.setData({
      batchText: ''
    })

    wx.showToast({
      title: '成功添加' + addCount + '支球队',
      icon: 'none'
    })
  },

  deleteTeam: function (event) {
    var index = Number(event.currentTarget.dataset.index)
    var teams = this.data.teams.slice()

    teams.splice(index, 1)
    this.saveTeams(teams)
  },

  goDraw: function () {
    if (this.data.teams.length < 2) {
      var tip = this.data.eventInfo && this.data.eventInfo.format === 'knockout'
        ? '至少需要 2 支球队才能生成对阵'
        : '至少需要 2 支球队才能抽签'

      wx.showToast({
        title: tip,
        icon: 'none'
      })
      return
    }

    if (this.data.eventInfo.format === 'group' && this.data.eventInfo.groupCount > this.data.teams.length) {
      wx.showToast({
        title: '球队数量不能少于小组数量',
        icon: 'none'
      })
      return
    }

    wx.navigateTo({
      url: '/pages/draw/draw?eventId=' + this.data.eventId
    })
  }
})
