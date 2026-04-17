import {useRouteError} from 'react-router-dom'
const Error =()=>{
    console.log(useRouteError());
    const error = useRouteError();
return (
    <div>
    <h1>
        Oops!!
    </h1>
    <h2>
        something went wrong
    </h2>
    <h3>
        {
            error?.data
        }
    </h3>
    </div>
)
}
export default Error;