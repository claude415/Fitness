import { styled } from "@mui/material";

type BaseTableProps = {
  colName: string;
  rowName: string;
  data: Array<Array<Array<any>>>;
};

const StyleTable = styled('table')({
  // border: '2px solid #000',
  borderCollapse: 'collapse',
  width: '100%',
  // tableLayout: 'fixed',

  'td': {
    borderBottom: '1px solid rgba(0, 0, 0, 0.1)',
    lineHeight: '22px',
    padding: '4px 2px',
    textAlign: 'center',
    minWidth: '100px',
    height: '40px'
  },
  '> thead': {
    display: 'block'
  }
})

const StyleTd = styled('td')({
  '> div': {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',

    '> .workout-item': {
      backgroundColor: 'rgba(0, 0, 0, 0.1)',
      display: 'block',
      lineHeight: '32px',
      whiteSpace: 'nowrap',
      textOverflow: 'ellipsis',
      overflow: 'hidden',
      textAlign: 'center',
      padding: '0 10px',
    }
  }
})

const StyledColTd = styled('td')({
  padding: '10px 2px !important'
})

const StyledRowTd = styled('td')({
  width: '90px',
})
const BaseTable = ({ colName, rowName, data  }: BaseTableProps) => {
  if (!data.length || !data[0].length) return null;
  return (
    <div style={{marginTop: '20px'}}>
      <StyleTable>
        <tbody>
          {
            colName && (
              <tr>
                <td></td>
                {
                  data[0].map((_, index) => {
                    return <StyledColTd key={index}>{colName} {index + 1}</StyledColTd>
                  })
                }
              </tr>
            )
          }
          
          {
            data.map((row, index) => {
              return (
                <tr key={index}>
                  {
                    rowName && <StyledRowTd>{rowName} {index + 1}</StyledRowTd>
                  }
                  
                  {
                    row.map((cell, innerIndex1) => (
                      <StyleTd key={innerIndex1}>
                        <div>
                          {
                            cell.map((it, innerIndex2) => (<div className="workout-item" key={innerIndex2}>{it}</div>))
                          }
                        </div>
                      </StyleTd>)
                    )
                  }
                </tr>
              )
            })
          }

        </tbody>
      </StyleTable>
    </div>
  );
}

export default BaseTable;