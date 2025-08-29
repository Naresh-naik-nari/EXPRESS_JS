import { loginUrl,registerUrl,studentUrl } from "./constant";


const postLoginData = async (inputData) => {
    const options = {
        method: "POST",
        body: JSON.stringify(inputData)
    };

    const response = await fetch(loginUrl, options);
    const data = await response.json();
    return data;
};

const postRegisterData = async (inputData) => {
    const options = {
        method: "POST",
        body: JSON.stringify(inputData)
    };

    const response = await fetch(registerUrl, options);
    const data = await response.json();
    return data;
};

const postStudentData = async (inputData) => {
    const options = {
        method: "POST",
        body: JSON.stringify(inputData)
    };

    const response = await fetch(studentUrl, options);
    const data = await response.json();
    return data;
};

export { postLoginData, postRegisterData, postStudentData };
