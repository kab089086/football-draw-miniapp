// Fisher-Yates 洗牌算法：把数组随机打乱。
function shuffle(list) {
  var result = list.slice()

  for (var i = result.length - 1; i > 0; i--) {
    var randomIndex = Math.floor(Math.random() * (i + 1))
    var temp = result[i]
    result[i] = result[randomIndex]
    result[randomIndex] = temp
  }

  return result
}

function getGroupName(index) {
  var letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  if (index < letters.length) {
    return letters.charAt(index) + '组'
  }
  return '第' + (index + 1) + '组'
}

// 小组赛抽签：先洗牌，再按顺序轮流放进各个小组，保证尽量平均。
function drawGroups(teams, groupCount) {
  var count = Number(groupCount) || 1
  var shuffledTeams = shuffle(teams)
  var groups = []

  for (var i = 0; i < count; i++) {
    groups.push({
      name: getGroupName(i),
      teams: []
    })
  }

  for (var j = 0; j < shuffledTeams.length; j++) {
    var groupIndex = j % count
    groups[groupIndex].teams.push(shuffledTeams[j])
  }

  return {
    type: 'group',
    groups: groups,
    shuffledTeams: shuffledTeams
  }
}

// 淘汰赛抽签：洗牌后两两配对，奇数球队时最后一队轮空。
function drawKnockout(teams) {
  var shuffledTeams = shuffle(teams)
  var matches = []

  for (var i = 0; i < shuffledTeams.length; i += 2) {
    var awayTeam = shuffledTeams[i + 1]

    matches.push({
      matchNo: matches.length + 1,
      home: shuffledTeams[i],
      away: awayTeam || '轮空',
      isBye: !awayTeam
    })
  }

  return {
    type: 'knockout',
    matches: matches,
    shuffledTeams: shuffledTeams
  }
}

// 单个小组的单循环赛程：使用固定首位、其余轮转的常见排法。
function createRoundRobinRounds(teams) {
  var list = teams.slice()
  var rounds = []

  if (list.length < 2) {
    return rounds
  }

  // 奇数队伍时补一个空位，遇到空位的球队本轮轮空。
  if (list.length % 2 === 1) {
    list.push(null)
  }

  var roundCount = list.length - 1
  var halfCount = list.length / 2

  for (var roundIndex = 0; roundIndex < roundCount; roundIndex++) {
    var matches = []

    for (var i = 0; i < halfCount; i++) {
      var home = list[i]
      var away = list[list.length - 1 - i]

      if (home && away) {
        matches.push({
          matchNo: matches.length + 1,
          home: home,
          away: away
        })
      }
    }

    rounds.push({
      roundNo: roundIndex + 1,
      matches: matches
    })

    var fixedTeam = list[0]
    var rotateTeams = list.slice(1)
    var lastTeam = rotateTeams.pop()
    rotateTeams.unshift(lastTeam)
    list = [fixedTeam].concat(rotateTeams)
  }

  return rounds
}

// 为每个小组生成组内单循环赛程。
function generateGroupSchedule(groups) {
  var schedule = []

  for (var i = 0; i < groups.length; i++) {
    schedule.push({
      groupName: groups[i].name,
      rounds: createRoundRobinRounds(groups[i].teams)
    })
  }

  return schedule
}

module.exports = {
  shuffle: shuffle,
  drawGroups: drawGroups,
  drawKnockout: drawKnockout,
  generateGroupSchedule: generateGroupSchedule
}
