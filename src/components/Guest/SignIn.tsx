import { useState } from "react";
import { useAppDispatch } from "../../app/hooks.ts";
import { useLazyFetchUserQuery } from "../../features/api/accountApi.ts";
import { createToken } from "../../utils/constants.ts";
import { setToken } from "../../features/token/tokenSlice.ts";

const SignIn = () => {
    const [login, setLogin] = useState("");
    const [password, setPassword] = useState("");
    const dispatch = useAppDispatch();
    const [fetchUser, { isLoading }] = useLazyFetchUserQuery();

    const handleClickSignIn = async () => {
        const token = createToken(login, password);
        const result = await fetchUser(token);

        if (result.data) {
            dispatch(setToken(token));
        } else {
            alert("Incorrect Login or Password");
        }
    };

    return (
        <>
            <label>Login: <input type="text" value={login} onChange={e => setLogin(e.target.value)} /></label>
            <label>Password: <input type="password" value={password} onChange={e => setPassword(e.target.value)} /></label>
            <button onClick={handleClickSignIn} disabled={isLoading}>
                {isLoading ? "Login..." : "Sign In"}
            </button>
            <button onClick={() => { setLogin(""); setPassword(""); }}>Clear</button>
        </>
    );
};

export default SignIn;