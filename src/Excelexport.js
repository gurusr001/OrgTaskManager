import React from 'react'
import * as FileSaver from 'file-saver'
import XLSX from 'sheetjs-style'
import {CButton }from '@coreui/react'
import csvIcon from 'src/assets/images/csv.png'
import PropTypes from 'prop-types'

const ExportExcel =({excelData, fileName}) =>{
    const fileType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
    const fileExtension = '.xlsx';

    const exportToExcel = async ()=>{
        let updateArray = [];
        for(let k=0; k < excelData.length; k++){
            const obj = {
                // "Username": excelData[k].username,
                "Division": excelData[k].division,
                "Activity Name": excelData[k].name,
                "Start Date":excelData[k].creation_date.split(' ')[0],
                "End Date":excelData[k].schedule_date,
                "Progress": excelData[k].progress,
                "Revised Date": excelData[k].revised_date,
                "Date Revisions": excelData[k].count,
                "KPI Value": excelData[k].kpi_data,
                "KPI Name": excelData[k].kpi_name,
                "KPI Last Released Date":excelData[k].kpi_date,
                "Last Updated Date":excelData[k].update_date.split(' ')[0]
            }
            updateArray.push(obj)
        }
        const ws = XLSX.utils.json_to_sheet(updateArray);
        const wb = {Sheets: { 'data': ws}, SheetNames: ['data']};
        const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type:'array'});
        const data = new Blob([excelBuffer], {type:fileType});
        FileSaver.saveAs(data, fileName+fileExtension);
    }

    return (
        <CButton color="link" onClick={(e)=>exportToExcel(fileName)}>
            <img src={csvIcon} width={40} />
        </CButton>
    )
}
ExportExcel.propTypes = {
    excelData: PropTypes.arrayOf(PropTypes.any),
    fileName: PropTypes.string.isRequired
  }
export default ExportExcel;
