import "./Sidebar.css"
// import "./sidebar.css";
import { assets } from "../../assets/assets"
import { useContext, useEffect, useState } from "react"
import { Context } from "../../Context/Context"


export let Sidebar = () => {
    let [menuBar, setMenuBar] = useState(false)
    let { preInput, setResultData, onSend, setQuestion, setInput,setIsShowQuestion } = useContext(Context)

    let clickPreInput = async (BtnInput) => {
        setInput(BtnInput)
        setQuestion(BtnInput)
        await onSend(BtnInput)
        console.log(BtnInput)
    }

    let newEdit = () => {
        setResultData("")
        setQuestion("")
        console.log("new one");
        setIsShowQuestion(false)
    }

// set localStoreage 


    return (
        <>
            <div className="sidebar">
                <div className="sideTop">
                    <div className="menu" onClick={() => setMenuBar((pre) => !pre)}>
                        <img src={assets.menu_icon} alt="" />
                    </div>
                    <div className="edit bgh" onClick={() => newEdit()}>
                        <img src={assets.edit} alt="" />
                        {menuBar && < h4 > New Chat</h4>}
                    </div>

                    {menuBar && < div className="recent">
                        <h3 className="bgh">Recent</h3>
                        {preInput.map((input, index) => {
                            return (
                                <div key={index} onClick={() => clickPreInput(input)} className="resentInput bgh">
                                    <img src={assets.message_icon} alt=""/>
                                    <h4 className="bgh">{input.slice(0, 18)}...</h4>
                                </div>
                            )
                        })}
                    </div>}

                </div>
                <div className="sideButtom">
                    <div className="setting bgh">
                        <img src={assets.setting_icon} alt="" />
                        {menuBar && <h4>Settings and help</h4>}
                    </div>
                </div>
            </div >
        </>
    )
}