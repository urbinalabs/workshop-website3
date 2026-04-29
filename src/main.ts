import 'bulma/css/bulma.css'
import './style.css'

import { createApp } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons'
import { faTerminal } from '@fortawesome/free-solid-svg-icons'
import App from './App.vue'
import { routeForPath } from './dev-routing'
import { siteTitle } from './site-title'
import { posts, site } from 'virtual:site-content'

library.add(faGithub, faLinkedin, faTerminal)

const root = document.querySelector('#app')

if (root && root.childElementCount === 0) {
  document.title = siteTitle(site)

  createApp(App, { ...routeForPath(window.location.pathname, posts), site, posts })
    .component('font-awesome-icon', FontAwesomeIcon)
    .mount(root)
}
