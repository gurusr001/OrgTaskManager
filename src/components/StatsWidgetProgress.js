import PropTypes from 'prop-types'
import React, {useState} from 'react'
import { CircularProgressbar, buildStyles  } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { format } from 'date-fns'
import { Tooltip } from 'react-tooltip'
import 'react-tooltip/dist/react-tooltip.css'
// import Division from 'src/framework/static/division'

const StatsWidgetProgress = (props) => {
    const { content, varient, isDefault } = props
    const [color, setColor] = useState('')
    const todayDate = useState(new Date().toISOString().split('T'))
    React.useEffect(()=>{
        if(content.progress ===100 && format(new Date(content.update_date ), "yyyy-MM-dd") <= content.schedule_date){
            setColor('#28a745')
        }else if((content.schedule_date < todayDate[0][0] && content.progress < 100) || (content.update_date > content.schedule_date && content.progress === 100)){
            setColor('#e55353')
        }else{
            setColor('#f9b115')
        }
    }, [])
    const truncateText=(text)=> {
        let maxLength=25;
        if (text.length > maxLength) {
            return text.substring(0, maxLength) + '...';
        }
        return text;
    }
    return (
        <>
            {varient === 'statsonly' && (
                <>
                    <div className={`${(varient === 'statsonly') && "bg-primary text-white"}  p-4 rounded`} style={{height:'148px'}}>
                        {varient === 'statsonly' && <h3 className='mb-0'>{content?.kpiname}</h3> }
                        <h1 className='mb-1'><strong>{content.kpivalue}</strong></h1>
                        {content.releasedate !== ''&& (<small>(Released on {(content.releasedate !== '') ? format(new Date(content.releasedate), "dd-MM-yyyy") : ""})</small>)}
                    </div>
                </>
            )}
            {varient !== 'statsonly' && (
            <>
                <h1 className='mb-0 text-center border-bottom' style={{minHeight:'63px',textTransform:'capitalize'}}><strong>{content?.kpi_name}</strong></h1> 
                <div className=' text-center border-bottom pb-2 bg-primary text-white' >
                    <h1 className='mt-2 mb-0'><strong>{content.kpi_data}</strong></h1>
                    {content.kpi_date !== '' ? 
                        (<small style={{height:'17px'}}>(Released on {format(new Date(content.kpi_date), "dd-MM-yyyy")}) </small>)
                        :
                        (<div style={{padding:'18.5px'}}></div>)
                    }
                </div>
                <div className='progress-bg mt-2 '>
                <div className='text-center'><small>Critical Task Progress</small></div>
                    <div className='p-2 text-center mx-auto' style={{ width: 100, height: 100 }}>
                        <CircularProgressbar value={content.progress} text={`${content.progress}%`} styles={buildStyles({
                            pathTransitionDuration: 5,
                            textColor: color,
                            pathColor: color,
                        })} />
                    </div>
                </div>
                <footer className='p-2 text-center activityStyle'> 
                    <a data-tooltip-id={"act-name"+content.id} data-for='global'>
                        {truncateText(content.name)}
                    </a>
                    <Tooltip id={"act-name"+content.id} aria-haspopup='true' >
                        <div className='tooltip-content-dasboard'>
                            <span>{content.name}</span>   
                        </div>
                    </Tooltip>
                    <p>Schedule Date: {format(new Date(content.schedule_date), "dd-MM-yyyy")}</p>
                    <p style={{height:'18px'}}>{(content.revised_date !== "") ? "Revised Date:  " + format(new Date(content.revised_date), "dd-MM-yyyy") : ""}</p>
                </footer>
            </>
            )}
        </>
  )
}

StatsWidgetProgress.propTypes = {
  content: PropTypes.any,
  varient: PropTypes.string,
  isDefault: PropTypes.any,
}

export default React.memo(StatsWidgetProgress)
