import { simulate } from '../app/simulate.mjs';

export function gatewayHandler(workload, config) {
    return (request,response)=>{
        const endpoint=new URL(request.url,'http://127.0.0.1').pathname;
        const data=endpoint==='/health'?{status:'ok'}:endpoint==='/report'?simulate(workload,config):null;
        response.writeHead(data&&request.method==='GET'?200:404,{'Content-Type':'application/json','Cache-Control':'no-store'});
        response.end(JSON.stringify(data&&request.method==='GET'?data:{error:'Unknown route'}));
    };
}
