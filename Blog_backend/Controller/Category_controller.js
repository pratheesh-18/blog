const MySql_pool=require("../Database/db.js")

exports. createCategory=(req,res)=>{
   
    
    const{category_name}=req.body
    let sqlQuery = 'INSERT INTO category (category_name) VALUES (?)' ;

  MySql_pool.getConnection((err,con)=>{
    if(err){
      res.status(400).json({errorcode:400,errorMessage:'Database connection error'})
    }
    else{
      con.query(sqlQuery,[category_name], (err,results)=>{
        con.release();
        
        if(err){
          res.status(400).json({errorcode:400,errorMessage:'querry error'})
        }
          else{
            res.status(200).json({message:'post sucessfully',results})
          }

      })
    

    }
  })
       
    
   
}


exports.  getCategory=(req,res)=>{
   
   
    let sqlQuery = 'SELECT* FROM category' ;

  MySql_pool.getConnection((err,con)=>{
    if(err){
      res.status(400).json({errorcode:400,errorMessage:'Database connection error'})
    }
    else{
      con.query(sqlQuery, (err,results)=>{
        con.release();
        
        if(err){
          res.status(400).json({errorcode:400,errorMessage:'querry error'})
        }
          else{
            res.status(200).json({message:'Get sucessfully',results})
          }

      })
    

    }
  })
       
    
   
}




exports.  updateCategory=(req,res)=>{
   
    
    const{category_id,category_name}=req.body
    const sqlQuery = 'UPDATE category SET category_name=? WHERE category_id = ?' ;

  MySql_pool.getConnection((err,con)=>{
    if(err){
      res.status(400).json({errorcode:400,errorMessage:'Database connection error'})
    }
    else{
      con.query(sqlQuery,[category_name,category_id], (err,results)=>{
        con.release();
        
        if(err){
            console.log(err);
          res.status(400).json({errorcode:400,errorMessage:'querry error'})
        }
          else{
            res.status(200).json({message:'updated sucessfully',results})
          }

      })
    

    }
  })
       
    
   
}

exports.  deleteCategory=(req,res)=>{

    const {category_id}=req.params
    let sqlQuery=`DELETE FROM category   WHERE category_id = ${category_id}`
    MySql_pool.getConnection((err,con)=>{
      if(err){
          res.status(400).json({errorcode:400,errorMessage:'Database connection error'})
  
      }
      else{
        con.query(sqlQuery,[category_id],(err,results)=>{
          con.release();
          if(err){
             res.status(400).json({errorcode:400,errorMessage:'querry error'})
          }
          else{
            res.status(200).json({ message:'deleted Sucessfully',results})
          }
        })
      }
    })
}