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

Page({
  data: {
    name: '',
    formats: [
      { label: '小组赛', value: 'group' },
      { label: '淘汰赛', value: 'knockout' }
    ],
    formatIndex: 0,
    format: 'group',
    currentFormatLabel: '小组赛',
    groupCount: 4,
    qualifyCount: 2
  },

  onNameInput: function (event) {
    this.setData({
      name: event.detail.value
    })
  },

  onFormatChange: function (event) {
    var index = Number(event.detail.value)
    var selected = this.data.formats[index]

    this.setData({
      formatIndex: index,
      format: selected.value,
      currentFormatLabel: selected.label
    })
  },

  onGroupCountInput: function (event) {
    this.setData({
      groupCount: event.detail.value
    })
  },

  onQualifyCountInput: function (event) {
    this.setData({
      qualifyCount: event.detail.value
    })
  },

  submitForm: function () {
    var name = cleanText(this.data.name)
    var groupCount = Number(this.data.groupCount)
    var qualifyCount = Number(this.data.qualifyCount)
    var now = Date.now()

    if (!name) {
      wx.showToast({
        title: '请输入赛事名称',
        icon: 'none'
      })
      return
    }

    if (this.data.format === 'group') {
      if (!groupCount || groupCount < 1) {
        wx.showToast({
          title: '小组数量必须大于等于 1',
          icon: 'none'
        })
        return
      }

      if (!qualifyCount || qualifyCount < 1) {
        wx.showToast({
          title: '每组出线数量必须大于等于 1',
          icon: 'none'
        })
        return
      }
    }

    var newEvent = {
      id: 'event_' + now,
      name: name,
      format: this.data.format,
      formatName: this.data.currentFormatLabel,
      groupCount: this.data.format === 'group' ? groupCount : 0,
      qualifyCount: this.data.format === 'group' ? qualifyCount : 0,
      teams: [],
      drawResult: null,
      schedule: [],
      status: 'editing',
      createdAt: formatDate(now),
      updatedAt: formatDate(now)
    }

    app.saveEvent(newEvent)

    wx.navigateTo({
      url: '/pages/teams/teams?eventId=' + newEvent.id
    })
  }
})
