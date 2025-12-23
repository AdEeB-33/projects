//API AND RESTFULL DESIGN
//API: a peice of software that can ba used by another peice of software ,inorder to allow application to talk to each other
// web api database->jason->api-
// restfull architecture
/*
1) seprate api into logical resources:all api we need to divide resources(represntaion) ->data associate it
2) exposed structure: eg www.adeebfi/adeeb diffrent end pont send diffrent data (end points should contain only resurce)
3) use http methods: GET: USED FOR READ, POST: CREATE NEW OBJECT,PUT CLIENT SENT DIFFRENT OBJE,PATCH ONLY PART OF OBJECT THAT HAS CHANGED DELETE
4) SEND DATA AS JSON
5) BE STATELESS: ALL STATES IS HANF=DLES ON CLIENT NOT ON SERVER 
*/
const fs=require("fs");
const express=require("express");
const app=express();
app.use(express.json());

const dat=JSON.parse(fs.readFileSync('./2.json','utf-8'));
app.get('/api/tour',(req,res)=>{
    res.status(200).json({
        status:'success',
        data:{
            dat
        }
    });
});
app.post('/api/tour',(req,res)=>{
    const newid=dat[dat.length-1].id*1+1;
    const newobj=Object.assign({
        id:newid},
        req.body);

        dat.push(newobj);
        fs.writeFile('./2.json','JSON.stringfy(dat)',(err)=>{
             res.status(200).json({
                status:'success',
                data:{
                    newobj
                }
             });
        });

});
app.get('/api/tour/:id',(req,res)=>{
const id=req.params.id*1;
if(id>dat.length){
    res.status(404).json({
        status:"fail",
        message:"invalid"
    });
}
const t=dat.find(el=>el.id==id);
res.status(200).json({
    status:"success",
    messagae:{
        data:t
    }
});
});
app.patch("/api/tour/:id", (req, res) => {
    const id = req.params.id * 1; 
    const tour = dat.find(el => el.id === id);

    if (!tour) {
        return res.status(404).json({
            status: "fail",
            message: "Invalid ID"
        });
    }

  
    Object.assign(tour, req.body);

    
    fs.writeFile("./2.json", JSON.stringify(dat, null, 2), err => {
        if (err) {
            return res.status(500).json({
                status: "fail",
                message: "Error writing file"
            });
        }

        res.status(200).json({
            status: "success",
            data: {
                tour
            }
        });
    });
});

app.delete("/api/tour/:id", (req, res) => {
    const id = req.params.id * 1; 
    const tourIndex = dat.findIndex(el => el.id === id);
    if (tourIndex === -1) {
        return res.status(404).json({
            status: "fail",
            message: "Invalid ID"
        });
    }
    dat.splice(tourIndex, 1);
    fs.writeFile("./2.json", JSON.stringify(dat, null, 2), err => {
        if (err) {
            return res.status(500).json({
                status: "fail",
                message: "Error writing file"
            });
        }
        res.status(204).json({
            status: "success",
            data: null
        });
    });
});

app.listen((8000),()=>{
    console.log("server started");
});
