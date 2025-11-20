import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {UserProfile} from "../../utils/types";
import {fetchUser, registerUser} from "../api/accountApi.ts";

const initialState = {
    user: {} as UserProfile,
    loading: false,
    error: null as string | null,
};

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setUser: (_state, action: PayloadAction<UserProfile>) => {
            _state.user = action.payload;
        },
        clearUser: () => initialState,
        changeFirstName: (state, action: PayloadAction<string>) => {
            state.user.firstName = action.payload;
        },
        changeLastName: (state, action: PayloadAction<string>) => {
            state.user.lastName = action.payload;
        },
    },
    extraReducers: builder => {
        builder
            .addCase(registerUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user;
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Registration Error";
            })
            .addCase(fetchUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user;
            })
            .addCase(fetchUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Error loading User Data";
            });
    }
});

export default userSlice.reducer;
export const {setUser, clearUser, changeFirstName, changeLastName} = userSlice.actions;
