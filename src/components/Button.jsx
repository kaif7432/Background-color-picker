function Button({Colorchange , color}){
    return (
        <>
          <button onClick={()=>Colorchange(color.hex)} className='h-10 w-14 m-3 shadow rounded-2xl ' style={{color:color.hex}}>{color.name}</button>
           
         </>
    )
} 

export default Button ;
