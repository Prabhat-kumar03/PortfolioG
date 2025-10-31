import React , {useState , useEffect} from 'react'
function Clock() {
    const [time,setTime] = useState(new Date());
    useEffect(()=>{
        const timer = setInterval(()=>{
            setTime(new Date());
        },1000);
        return ()=> clearInterval(timer);
    },[]);
    function format_hour(){
        let hours = time.getHours();
        hours = hours % 12 || 12;
        return hours < 10 ? `0${hours}` : hours;
    }
    function format_min(){
        let minutes = time.getMinutes();
        minutes = minutes < 10 ? `0${minutes}` : minutes;
        return minutes;
    }
    function format_meridian(){
        let hour = time.getHours();
        return hour >= 12 ? 'PM' : 'AM';
    }
    return (
        <>
        <div className="flex flex-col items-center">
            <div className="text-6xl font-bold text-orange-600 pr-8">{format_hour()}</div>
            <div className="text-6xl font-bold text-black">
                {format_min()}
                <span className="text-xl font-bold text-black">{format_meridian()}</span>
            </div>
        </div>
        </>
    )
}

export default Clock
