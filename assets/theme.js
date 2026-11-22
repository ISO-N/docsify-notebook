;(function () {
  var STORAGE_KEY = 'docsify-theme'
  var root = document.documentElement
  var media = window.matchMedia('(prefers-color-scheme: dark)')

  function getStored() {
    try {
      return localStorage.getItem(STORAGE_KEY)
    } catch (e) {
      return null
    }
  }

  function apply(theme) {
    root.setAttribute('data-theme', theme)
    var meta = document.querySelector('meta[name="theme-color"]')
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#141a17' : '#f4f5f0')
    }
    syncButton()
  }

  function syncButton() {
    var btn = document.querySelector('.theme-toggle')
    if (!btn) return
    var dark = root.getAttribute('data-theme') === 'dark'
    btn.textContent = dark ? '日' : '夜'
    btn.title = dark ? '切换到亮色模式' : '切换到暗色模式'
    btn.setAttribute('aria-label', btn.title)
  }

  // 跟随系统；用户选过则用用户的选择
  apply(getStored() || (media.matches ? 'dark' : 'light'))

  var onSystemChange = function (e) {
    if (!getStored()) apply(e.matches ? 'dark' : 'light')
  }
  if (media.addEventListener) {
    media.addEventListener('change', onSystemChange)
  } else if (media.addListener) {
    media.addListener(onSystemChange)
  }

  window.docsifyTheme = {
    mount: function () {
      if (document.querySelector('.theme-toggle')) {
        syncButton()
        return
      }
      var btn = document.createElement('button')
      btn.type = 'button'
      btn.className = 'theme-toggle'
      btn.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'
        try {
          localStorage.setItem(STORAGE_KEY, next)
        } catch (e) {
          /* 隐私模式下忽略 */
        }
        apply(next)
      })
      document.body.appendChild(btn)
      syncButton()
    }
  }
})()
