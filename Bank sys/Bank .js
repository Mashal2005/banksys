const fs = require('fs');
const XLSX = require('xlsx');
const File_Path = ''

class bank {
    constructor(BNname){
        this.BNname=BNname;
        this.accounts=new Map();
        this.loadFromExcel();
    }
    loadFromExcel() {
        if (fs.existsSync(File_Path)){
            console.log('The data base is loadded')
        }else{
            console.log('No existing database found')
            const data = [
                ['user id','pass word','balance']
            ]
            const database = XLSX.utils.aoa_to_sheet(data)
            console.log('new data bsae created')
        }
    }
}