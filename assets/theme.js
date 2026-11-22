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

  var MOON_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>'
  var SUN_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4 17 7M7 17l-1.6 1.6"/></svg>'

  function syncButton() {
    var btn = document.querySelector('.theme-toggle')
    if (!btn) return
    var dark = root.getAttribute('data-theme') === 'dark'
    btn.innerHTML = dark ? SUN_ICON : MOON_ICON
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
