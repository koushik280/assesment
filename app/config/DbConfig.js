const mongoose=require('mongoose')

const Connection=async()=>{
    try{
        const con=await mongoose.connect(process.env.MONGOOSE_URL)
        if(con)
        {
            console.log('Database Connected');
            
        }
    }
    catch(err)
    {
        console.log('Database not Connected');
        
    }
}

module.exports=Connection