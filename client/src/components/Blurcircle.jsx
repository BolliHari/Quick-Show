const Blurcircle = ({top = "auto" , right = "auto" , left="auto" , bottom = "auto"}) => {
  return (
    <div className="absolute -z-50 h-58 w-58 aspect-square bg-primary/30 rounded-full blur-3xl" style={{top:top, right:right, left:left,bottom:bottom}}>
      
    </div>
  )
}

export default Blurcircle
