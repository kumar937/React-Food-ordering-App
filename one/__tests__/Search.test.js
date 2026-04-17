import { fireEvent, render,screen } from "@testing-library/react"
import Body from "../src/Components/Body"
import { BrowserRouter } from "react-router-dom"
import { act } from "react"
import Mock_Data from '../src/utils/RestaurantsMockData.json'
import "@testing-library/jest-dom"
import { Button } from "bootstrap"
const renderBody = async ()=>{
    global.fetch = jest.fn(()=>{
        return Promise.resolve(
            {
                json: ()=>{
                    return Promise.resolve(Mock_Data)
                }
            }
        )
    })

    await act(async()=>render(<BrowserRouter><Body/></BrowserRouter>))
}
it("Should check restaurants got loaded on load of body component",async ()=>{
    //global.fetch = jest.fn(()=>{
       // return Promise.resolve({
         //   json: ()=>{
           //     return Promise.resolve(Mock_Data)
            //}
    //})
    //})
    //await act( () => (render(<BrowserRouter><Body/></BrowserRouter>)))
    await renderBody()
    const Restauransbeforesearch = screen.getAllByTestId('restaurant-card')
    expect(Restauransbeforesearch.length).toBe(20)
})

it("Should check weather Pizza restaurants got displayed on search with textInput",async ()=>{
    await renderBody();
    //finding search input box and entering search text to it
    const searchinput = screen.getByTestId('search-input')
    
    fireEvent.change(searchinput,{target:{value:"pizza"}})
    //find a search button and clicking it
    const searchBtn = screen.getByRole("button", { name: "Search" });
    
    fireEvent.click(searchBtn)
    const restoCards =   screen.getAllByTestId('restaurant-card')
    expect(restoCards.length).toBe(4);
})

it("Should check top rated restaurants functionality",async ()=>{//we should declare it as async because we are doing state updates inside body compoennt
    await renderBody();
    const filterbtn = screen.getByRole("button",{name:"Top Rated Restaurents"})
    fireEvent.click(filterbtn);
    const restoCards = screen.getAllByTestId('restaurant-card');
    expect(restoCards.length).toBe(15);

})
