
export let GeminiAPI = async (promt) => {
    // console.log(promt);
    try {
        let rep = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyAbd8gSQRLkS_Bnm7x_DVDM9_OWwZR3wq4", //AIzaSyA5owRjp9U30LeYQS3CFdmizfsuEj79FUY,        AIzaSyAbd8gSQRLkS_Bnm7x_DVDM9_OWwZR3wq4
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    "contents": [
                        {
                            "parts": [
                                {
                                    "text": JSON.stringify(promt)
                                }
                            ]
                        }
                    ]
                })
            }
        )
        if (rep.status === 429) {
            return "⚠️ Too many requests. Please wait a moment.";
        }
        let data = await rep.json();
        console.log("Full API response:", data.candidates[0].content.parts[0].text.trim());
        return data.candidates[0].content.parts[0].text.trim()
        // setResult(data.candidates[0].content.parts[0].text.trim());
    } catch (error) {
        console.log(error);
        return error
        // setResult(error);
    }
}
