import Contact from '../src/Components/Contact'
import {screen,render} from '@testing-library/react'
import '@testing-library/jest-dom'



describe("Unit test cases for Contactus Page", () => {//describe is a method used to group test cases u can have nested describes as well
    test("Test weather the contact us page loaded or not", () => {//test or it both saem used to define a test case
        render(<Contact />)//this component will be rendered in the JSDOM//To render JSX in Babel we need to use @babel/preset-react
        const heading = screen.getByRole("heading");
        //console.log(heading);//this will be a js element or react object or Dom object
        expect(heading).toBeInTheDocument();//this is provided by jest-dom
    })

    it("To test weather name Input elemnet loaded or not", () => {
        render(<Contact />)
        const element = screen.getByPlaceholderText("name")//input element is refered as textbox
        expect(element).toBeInTheDocument();
    })

    it("To test weatherr two input elements rendered in Contact page", () => {
        render(<Contact />)
        const InputElements = screen.getAllByRole("textbox")//it will return all input elements
        expect(InputElements.length).toBe(2);
    })

    test("To check weather Button is rendered or not ", () => {
        render(<Contact />)
        expect(screen.getByText("Submit")).toBeInTheDocument();
    })
})
