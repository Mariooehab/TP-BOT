const giveaways = new Map();


module.exports = {

    create(id, data){
        giveaways.set(id, data);
    },


    get(id){
        return giveaways.get(id);
    },


    delete(id){
        giveaways.delete(id);
    },


    all(){
        return giveaways;
    }

};