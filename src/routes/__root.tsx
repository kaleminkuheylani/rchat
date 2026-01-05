import {  createRootRoute } from '@tanstack/react-router'
import { Home } from '../../components/Home'
export const Route = createRootRoute({
  component: () => (
   <Home />
  ),
})
