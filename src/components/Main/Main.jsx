import { useContext, useState } from "react"
import { assets } from "../../assets/assets"
import "./Main.css"
import { GeminiAPI } from "../../geminiAPI/gemini"
import { Context } from "../../Context/Context"
export let Main = () => {

    let {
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
        isShowQuestion,
        setIsShowQuestion,
        onSend,
    } = useContext(Context)


    return (
        <div className="main">
            <div>
                <h2 className="logo">Gimini</h2>
                <div className="container">
                    {<div className="result">
                        {isShowQuestion && <div>
                            <img className="icone" src={assets.gemini_icon} alt="" />
                            <p className="question">{question}</p>

                        </div>}
                        {isLoading && <p className="loader">
                            <p />
                            <p />
                            <p />
                            <p />
                        </p>}
                        {isShowResult && <p className="resultData"  dangerouslySetInnerHTML={{ __html: resultData }}></p>}
                    </div>}
                    <div className="prompt">
                        <form className="textInput">
                            <input type="text" onChange={(e) => setInput(e.target.value)} value={input} placeholder="Ask Gemini" />
                            <button onClick={(e) => {
                                e.preventDefault()
                                onSend()
                            }}><i className="fa-regular fa-paper-plane"></i></button>
                        </form>
                        <div className="promptSti">
                            <div>
                                <img src={assets.plus_icon} alt="" />
                            </div>
                            <div>
                                <img src={assets.mic_icon} alt="" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}