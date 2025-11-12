import { useListContext } from 'react-admin';
import { Button, Toolbar, Select, MenuItem, TextField, Typography, Box } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export const CustomPagination = () => {
  const { page, hasPreviousPage, hasNextPage, total, perPage, data, setPerPage, setPage } = useListContext();
  
  // Calculate total number of pages
  const totalPages = Math.ceil(total / perPage);
  
  // Function to create page numbers for the pagination display
  const getPageNumbers = () => {
    const pageNumbers: (string | number)[] = [];
    
    if (totalPages <= 7) {
      // If total pages are less than or equal to 7, show all pages
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      // For 8 or more pages, use the pagination logic
      if (page <= 4) {
        // If we are in the first 4 pages, show 1 2 3 4 5 ... last page
        for (let i = 1; i <= 5; i++) {
          pageNumbers.push(i);
        }
        pageNumbers.push('...');
        pageNumbers.push(totalPages);
      } else if (page >= totalPages - 3) {
        // If we are in the last 4 pages, show first page ... 5 6 7 8 9
        pageNumbers.push(1);
        pageNumbers.push('...');
        for (let i = totalPages - 4; i <= totalPages; i++) {
          pageNumbers.push(i);
        }
      } else {
        // If we are in the middle, show first page ... 4 5 6 ... last page
        pageNumbers.push(1);
        pageNumbers.push('...');
        for (let i = page - 1; i <= page + 1; i++) {
          pageNumbers.push(i);
        }
        pageNumbers.push('...');
        pageNumbers.push(totalPages);
      }
    }
    
    return pageNumbers;
  };
    
  // Handle direct page click
  const handlePageClick = (pageNum: number) => {
    if (pageNum !== page) {
      setPage(pageNum);
    }
  };
    
  return (
    <Toolbar className="pagination-tool-bar" >
      {/* Per Page Dropdown */}
      <Select
        value={perPage}
        onChange={(event) => setPerPage(Number(event.target.value))}
      >
        {[5, 10, 25, 50].map((size) => (
          <MenuItem key={size} value={size}>{size} per page</MenuItem>
        ))}
      </Select>

      <div className="page-control-wrapper">
        {/* Previous Button */}
        {hasPreviousPage && (
          <Button
            key="previous"
            onClick={() => setPage(page - 1)}
            startIcon={<ArrowBackIcon />}
            className='page-number arrow-icon'
          />
        )}

        {/* Page Numbers */}
        <Box className="page-control-wrapper">
          {getPageNumbers().map((num, index) => (
            num === '...' || num === page ? (
              // Render '...' as Typography
              <Typography key={index} className={`page-number ${num === page ? 'current' : ''}`}>
                {num}
              </Typography>
            ) : (
              <Button
                key={index}
                onClick={() => num !== '...' && handlePageClick(Number(num))}
                className='page-number'
              >
                {num}
              </Button>
            )
          ))}
        </Box>

        {/* Next Button */}
        {hasNextPage && (
          <Button
            key="next"
            onClick={() => setPage(page + 1)}
            startIcon={<ArrowForwardIcon />}
            className='page-number arrow-icon'
          />
        )}
      </div>
      
      {/* Total Records Display */}
      <Typography variant="body2" className='opacity-60'>
          Displaying {data?.length} of {total} records
      </Typography>
    </Toolbar>
  );
};
