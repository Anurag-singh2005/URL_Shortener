import React from 'react'
import {Bar} from 'react-chartjs-2'
import{
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Legend,Tooltip,
    Filler,
} from 'chart.js'

ChartJS.register(
    BarElement,
    Tooltip,
    CategoryScale,
    LinearScale,
    Legend,
    Filler
)

const Graph = ({graphData}) => {
const labels = graphData?.map((item) => `${item.clickDate}`);    const userPerDaya=graphData?.map((item)=>item.count);
    const data={
        labels:
          graphData.length>0?labels:["" ,"","","","","","","","","","","","",""],
        datasets:[
            {
                label:'Total Clicks',
                data:
                graphData.length>0?userPerDaya:[1,2,3,4,5,6,7,6,5,4,3,2,1],
                backgroundColor: "#2563EB",
                borderColor: "#2563EB",
                pointBorderColor:"red",
                fill:true,
                tension:0.4,
                barThickness:20,
                categoryPercentage:1.5,
                barPercentage:1.5,
            },
        ],
  };
    const options={
        maintainAspectRatio:false,
        responsive:true,
        plugins:{
            legend:{
                display:true,
            },
        },
        scales:{
            y:{
                beginAtZero:true,
                ticks:{
                    callback:function(value){
                        if(Number.isInteger(value)){
                            return value.toString();
                        }
                        return "";
                    },
                },
                title:{
                    display:true,
                    text:"Number of Clicks",
                    font:{
                        family:"Arial",
                        size:16,
                        weight:"bold",
                        color:"#FF0000",
                    },
                },
            },
            x:{
                beginAtZero:true,
                title:{
                display:true,
                text:"Date",
                font:{
                    family:"Arial",
                    size:16,
                    weight:"bold",
                    color:"#FF0000",
                },
            },
        },
    },
};
    return <Bar className="w-full" data={data} options={options}/>;
};
export default Graph;