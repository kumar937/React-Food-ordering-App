import Header from '../src/Components/Header';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import appStore from '../src/ReduxStore/appStore';

const renderHeader = () => {
  return render(
    <BrowserRouter>
      <Provider store={appStore}>
        <Header />
      </Provider>
    </BrowserRouter>
  );
};
describe("here we are testing header component",()=>{
it("should load header with login button", () => {
  renderHeader();

  const loginButton = screen.getByRole("button", { name: /login/i });

  expect(loginButton).toBeInTheDocument();
});

it("should toggle login to logout on click", () => {
  renderHeader();

  const loginButton = screen.getByRole("button", { name: /login/i });

  fireEvent.click(loginButton);

  

  const logoutButton = screen.getByRole("button", { name: /logout/i });

  expect(logoutButton).toBeInTheDocument();
});
it("Should check weather a cart text present in the header component or not",()=>{
    renderHeader();
    const cart =screen.getByText(/Cart/)
    expect(cart).toBeInTheDocument()
})
})
