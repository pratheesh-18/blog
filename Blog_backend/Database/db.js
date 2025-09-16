const MySql =require("mysql2")

const MySql_pool = MySql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'blog',
    port: 3306,
    ssl: false
});

module.exports =  MySql_pool ;
