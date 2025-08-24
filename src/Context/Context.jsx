import { createContext, useEffect, useState } from "react";
import { GeminiAPI } from "../geminiAPI/gemini";

export let Context = createContext()




let ContextProvider = (props) => {

 let [preInput, setPreInput] = useState(() => {
        let saved = localStorage.getItem("inputs");
        return saved ? JSON.parse(saved) : [];
    });


    let [input, setInput] = useState("")
    let [question, setQuestion] = useState("")
    let [resultData, setResultData] = useState("")
    // let [preInput, setPreInput] = useState([])
    let [preResultData, setPreResultData] = useState([])
    let [isLoading, setIsLoading] = useState(false)
    let [isShowResult, setIsShowResult] = useState(false)
    let [isShowQuestion, setIsShowQuestion] = useState(false)
    
    
    let dealyText = (index, nextWord) => {
        setTimeout(() => {
            setResultData((pre) => pre + nextWord)
        }, index * 75)
    }
    let onSend = async (sideBarInput) => {

        setIsLoading(true)
        setIsShowQuestion(true)
        setResultData("")
        // setQuestion("")
        setInput("")
        let rep;

        if (sideBarInput !== undefined) {
            setQuestion(sideBarInput)
            rep = await GeminiAPI(sideBarInput)
            console.log("sideBarInput");
            console.log(preInput);
            console.log("sideBarInput :", sideBarInput);

        }
        else {
            setQuestion(input)
            rep = await GeminiAPI(input)
            setPreInput((pre) => [...pre, input])
            console.log("input Tag");
            console.log(preInput);
            // console.log("sideBarInput :", sideBarInput);

        }

        let newRepArr = rep.split("**")
        let newRep = ""
        for (let i = 0; i < newRepArr.length; i++) {
            if (i === 0 || i % 2 === 0) {
                newRep += newRepArr[i]
            } else {
                newRep += "<span>" + newRepArr[i] + "</span>";
            }
        }

        let newRep2 = newRep.split("*").join("<br>");
        let newRepArr2 = newRep2.split(" ")

        for (let i = 0; i < newRepArr2.length; i++) {
            let nextWord = newRepArr2[i]
            dealyText(i, nextWord + " ")
        }
        // console.log(newRep2);
        // setResultData(newRep2);

        setIsLoading(false)
        setIsShowResult(true)
    }

    let contextValue = {
        input,
        setInput,
        resultData,
        setResultData,
        preInput,
        setPreInput,
        preResultData,
        setPreResultData,
        isLoading,
        setIsLoading,
        isShowResult,
        setIsShowResult,
        question,
        setQuestion,
        isShowQuestion,
        setIsShowQuestion,
        onSend,
    }

    return (
        <Context.Provider value={contextValue}>
            {props.children}
        </Context.Provider>
    )
}

export default ContextProvider

