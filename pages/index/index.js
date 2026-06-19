var config = require('../../utils/config.js')

Page({
  data: {
    associationName: config.associationName,
    systemName: config.systemName,
    fullSystemName: config.fullSystemName,
    serviceToolName: config.serviceToolName,
    footerNotice: config.footerNotice
  },

  goCreate: function () {
    wx.navigateTo({
      url: '/pages/create/create'
    })
  },

  goMy: function () {
    wx.navigateTo({
      url: '/pages/my/my'
    })
  }
})
