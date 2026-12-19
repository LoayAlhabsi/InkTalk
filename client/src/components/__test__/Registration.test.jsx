import { describe,it,expect } from "vitest";
import { render,screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import Registration from "../Registration";

const store=configureStore({
    reducer:{
        user:(state={
            user: {},
            users: [],
            isLoading: false,
            isSuccess: false,
            isError: false,
            message: ""
        })=>state
    }
});

describe("Registration Data",()=>{
    const renderRegistration=()=>{
        render(
            <Provider store={store}>
                <BrowserRouter>
                    <Registration/>
                </BrowserRouter>
            </Provider>
        )
    }
    it("Username Format",async()=>{
        renderRegistration();
        const user=userEvent.setup();
        const usernameInput=screen.getByLabelText(/username/i);
        //Valid Input
        await user.type(usernameInput,"reader1");
        //Invalid Input
        //await user.type(usernameInput,"ab");
        expect(usernameInput.value.length).toBeGreaterThanOrEqual(3);
    })
    it("Email Format",async()=>{
        renderRegistration();
        const user=userEvent.setup();
        const emailInput=screen.getByLabelText(/email/i);
        const emailRegEx=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        //Valid Input
        await user.type(emailInput,"abc.123@gmail.com");
        //Invalid Input
        //await user.type(emailInput,"abc.123gmail.com");
        expect(emailRegEx.test(emailInput.value)).toBe(true);
    })
    it("Password Format",async()=>{
        renderRegistration();
        const user=userEvent.setup();
        const pwdInput=screen.getByLabelText("Password");
        const passwordRegex =/^(?=.*\d).{8,}$/;
        //Valid Input
        await user.type(pwdInput,"Abcdef12");
        //Invalid Input
        //await user.type(pwdInput,"abc123");
        expect(passwordRegex.test(pwdInput.value)).toBe(true);
    })
})
