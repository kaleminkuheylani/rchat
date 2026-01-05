import { createFileRoute } from "@tanstack/react-router";
import "../../src/styles.css"
import { Home } from "../../components/Home";

export const Route=createFileRoute("/")({
  component:HomePage,
})

export function HomePage(){
  return(
    <div >
      <Home/>
    </div>
  )
}