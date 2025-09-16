const MySql_pool=require("../Database/db.js")





exports.createPost= (req,res)=>{
   
    
    const{	title,	content,	aurthor	 }=req.body
    let image_url=req.file.filename
    let sqlQuery =  'INSERT INTO posts (image_url,	title,	content,aurthor) VALUES ( ?,?,?, ?)';
   
    
  MySql_pool.getConnection((err,con)=>{
    if(err){
      res.status(400).json({errorcode:400,errorMessage:'Database connection error'})
    }
    else{
      con.query(sqlQuery,[image_url,	title,	content,		aurthor], (err,results)=>{
        con.release();
        
      
        if(err){
          console.log(err);
          res.status(400).json({errorcode:400,errorMessage:'querry error'})
        }
          else{
            res.status(200).json({message:'post sucessfully',results})
            console.log(results);
            
          }

      })
    

    }
  })
       
    
   
}


exports.getPost=(req,res)=>{
   
   
  let sqlQuery = 'SELECT* FROM posts' ;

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


exports. getTrendingPosts=(req,res)=>{
   
   
  let sqlQuery = 'SELECT * FROM `posts` ORDER BY `created_at` DESC LIMIT 25;' ;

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

exports.getEditorPosts=(req,res)=>{
   
   
  let sqlQuery = 'SELECT * FROM `posts` ORDER BY `views` DESC;';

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

exports. getHeroPost=(req,res)=>{
   
   
  let sqlQuery = 'SELECT * FROM `posts` ORDER BY `views` DESC LIMIT 1;';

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

exports. getSinglePost=(req,res)=>{
   
  const {id}=req.params
 let sqlQuery = 'SELECT* FROM posts  WHERE id=?' ;

MySql_pool.getConnection((err,con)=>{
 if(err){
   res.status(400).json({errorcode:400,errorMessage:'Database connection error'})
 }
 else{
   con.query(sqlQuery,[id] ,(err,results)=>{
     console.log(results);
     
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

exports. getCategoryPosts=(req,res)=>{
   
  const {category_id}=req.params
  let sqlQuery = 'SELECT* FROM posts WHERE category_id=?' ;

MySql_pool.getConnection((err,con)=>{
  if(err){
    res.status(400).json({errorcode:400,errorMessage:'Database connection error'})
  }
  else{
    con.query(sqlQuery,[category_id] ,(err,results)=>{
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




exports. updatePost=(req,res)=>{
   
    
    const{id,image_url,	title,	content,	created_at,	category_id	,aurthor}=req.body
    const sqlQuery = 'UPDATE posts SET image_url = ?,title= ?, content= ?, created_at=?, category_id= ? ,aurthor=? WHERE id = ?' ;

  MySql_pool.getConnection((err,con)=>{
    if(err){
      res.status(400).json({errorcode:400,errorMessage:'Database connection error'})
    }
    else{
      con.query(sqlQuery,[image_url,	title,	content,	created_at,	category_id	,aurthor,id], (err,results)=>{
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

exports. updateViews=(req,res)=>{
   
    
  const{id}=req.params
  const sqlQuery = 'UPDATE posts SET `views`=`views`+1 WHERE id=?;' ;

MySql_pool.getConnection((err,con)=>{
  if(err){
    res.status(400).json({errorcode:400,errorMessage:'Database connection error'})
  }
  else{
    con.query(sqlQuery,[id], (err,results)=>{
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


exports.updateLikes=(req,res)=>{
   
    
  const{id}=req.params
  const sqlQuery = 'UPDATE posts SET `post_like`=`post_like`+1 WHERE id=?;' ;

MySql_pool.getConnection((err,con)=>{
  if(err){
    res.status(400).json({errorcode:400,errorMessage:'Database connection error'})
  }
  else{
    con.query(sqlQuery,[id], (err,results)=>{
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

exports. deletePost=(req,res)=>{

    const {id}=req.params
    let sqlQuery=`DELETE FROM posts  WHERE id = ?`
    MySql_pool.getConnection((err,con)=>{
      if(err){
          res.status(400).json({errorcode:400,errorMessage:'Database connection error'})
  
      }
      else{
        con.query(sqlQuery,[id],(err,results)=>{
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