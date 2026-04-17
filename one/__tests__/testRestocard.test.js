import "@testing-library/jest-dom"
import Restaurant from'../src/Components/Restaurant'
import {resList} from '../src/utils/Restaurantmockdata'
import {render,screen} from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom';

it("Should check weather a card with open label is rendered or not",()=>{
   //console.log(resList.restaurants.length)
   const rests = resList.restaurants;
     render(<BrowserRouter><Restaurant restaurants={rests}/></BrowserRouter>)
     const restocards = screen.getAllByText(/open/i)
    expect(restocards.length > 0).toBe(true)
})

it("Should check weather a Pizza Hut restaurant is rendered or not",()=>{
   //console.log(resList.restaurants.length)
   const rests = resList.restaurants;
     render(<BrowserRouter><Restaurant restaurants={rests}/></BrowserRouter>)
     const restocards = screen.getAllByText(/Pizza Hut/i)
    expect(restocards.length > 0).toBe(true)
})