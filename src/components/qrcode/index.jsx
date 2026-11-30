import React from 'react'
import { useState } from 'react'
import QRCode from 'react-qr-code'


const QRCodeGenerator = () => {
    const [Qrcode, setQrcode] = useState('');
    const [input, setInput] = useState('');
    function handlegenerate() {
        setQrcode(input);
        setInput('');
    }
    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
            <h1>QR CODE GENERATOR</h1>
            <div>
                <input onChange={(e) => setInput(e.target.value)}

                    value={input}
                    type="text" name='qr-code' placeholder='enter your value here' />
                <button

                    disabled={input && input.trim() !== "" ? false : true}
                    onClick={handlegenerate}>Generate</button>
            </div>
            <div>
                <QRCode id="qr-code-value" value={Qrcode} size={400} bgColor='white' />

            </div>
        </div>
    )
}

export default QRCodeGenerator
