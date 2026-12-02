import React from 'react'
import { useState, useEffect } from 'react'
import './scroll.css'
const index = ({ url }) => {

    const [data, setdata] = useState([])
    const [loading, setloading] = useState(false)
    const [Errormessage, setErrormessage] = useState('')
    const [scrollpercentage, setscrollpercentage] = useState('')


    useEffect(() => {
        fetchData(url);

    }, [url])

    async function fetchData(getUrl) {
        try {
            setloading(true)
            const response = await fetch('https://dummyjson.com/products')
            const extracteddata = await response.json();
            if (extracteddata?.products.length > 0) {
                setdata(extracteddata.products)
            }
        } catch (error) {
            console.log(error);
            setErrormessage(error.message)
        }
    }

    useEffect(() => {
        window.addEventListener("scroll", changeprogressbar)
        return () => {
            window.removeEventListener("scroll", changeprogressbar);
        };

    }, [scrollpercentage])

    function changeprogressbar() {
        const scrollY = window.scrollY;
        const scroll = document.documentElement.scrollHeight;
        const clientheight = window.innerHeight;
        const Progress = scrollY / (scroll - clientheight) * 100;
        setscrollpercentage(Progress)
    }


    return (
        <div>
            <div className='scrollbar'>
                <h1>SCROLLBAR</h1>
                <div className='progressbar' style={{ width: `${scrollpercentage}%` }}>
                </div>

            </div>
            <div className="data">
                {data.map((data) => {
                    return <p key={data.id}>{data.title}</p>
                })}
            </div>

        </div>
    )
}

export default index
