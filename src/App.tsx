import Navigation from "@/components/Navigation"
import { Routes, Route } from 'react-router-dom'
import Pages from '@/pages/index'
import { type NavItem } from '@/types/navigationType'

const NAVITEMS:NavItem[] = [
  {name:"Home", path: '/home', page: Pages.Home },
  {name:"Other", path: '/other', page: Pages.Other },
  {name:"Other", path: '/index', page: Pages.Other },
  {name:"Other", path: '/history', page: Pages.Other },
]



function App() {

  return (
    <>
      <Navigation navigationList={NAVITEMS} />
      {/* 通过 navigation修改路由, routes决定展示路由对应的页面组件 */}
      <Routes>
        {NAVITEMS.map(item => (
          <Route path={item.path} element={<item.page />} />
        ))}
      </Routes>
    </>
  )
}

export default App
