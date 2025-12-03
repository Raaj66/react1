import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Button } from '@mui/material';
import { DeleteOutlineRounded, EditOutlined } from '@mui/icons-material';

const rows = [
  {
    name: 'Frozen yoghurt',
    calories: 159,
    fat: 6.0,
    carbs: 24,
    protein: 4.0,
  },
  {
    name: 'Ice cream sandwich',
    calories: 237,
    fat: 9.0,
    carbs: 37,
    protein: 4.3,
  },
  {
    name: 'Eclair',
    calories: 262,
    fat: 16.0,
    carbs: 24,
    protein: 6.0,
  },
  {
    name: 'Cupcake',
    calories: 305,
    fat: 3.7,
    carbs: 67,
    protein: 4.3,
  },
  {
    name: 'Gingerbread',
    calories: 356,
    fat: 16.0,
    carbs: 49,
    protein: 3.9,
  },
  {
    name: 'Frozen yoghurt',
    calories: 159,
    fat: 6.0,
    carbs: 24,
    protein: 4.0,
  },
  {
    name: 'Ice cream sandwich',
    calories: 237,
    fat: 9.0,
    carbs: 37,
    protein: 4.3,
  },
  {
    name: 'Eclair',
    calories: 262,
    fat: 16.0,
    carbs: 24,
    protein: 6.0,
  },
  {
    name: 'Cupcake',
    calories: 305,
    fat: 3.7,
    carbs: 67,
    protein: 4.3,
  },
  {
    name: 'Gingerbread',
    calories: 356,
    fat: 16.0,
    carbs: 49,
    protein: 3.9,
  },
  {
    name: 'Frozen yoghurt',
    calories: 159,
    fat: 6.0,
    carbs: 24,
    protein: 4.0,
  },
  {
    name: 'Ice cream sandwich',
    calories: 237,
    fat: 9.0,
    carbs: 37,
    protein: 4.3,
  },
  {
    name: 'Eclair',
    calories: 262,
    fat: 16.0,
    carbs: 24,
    protein: 6.0,
  },
  {
    name: 'Cupcake',
    calories: 305,
    fat: 3.7,
    carbs: 67,
    protein: 4.3,
  },
  {
    name: 'Gingerbread',
    calories: 356,
    fat: 16.0,
    carbs: 49,
    protein: 3.9,
  },
];

export default function BasicTable() {
  return (
    <TableContainer component={Paper} sx={{ height: 500 }}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table" stickyHeader>
        <TableHead >
          <TableRow >
            <TableCell style={{ backgroundColor: "red" }}>Quick Action</TableCell>
            <TableCell align="right" style={{ backgroundColor: "red" }}>P3 ID</TableCell>
            <TableCell align="right" style={{ backgroundColor: "red" }}>Project Name</TableCell>
            <TableCell align="right" style={{ backgroundColor: "red" }}>SDLC Phase</TableCell>
            <TableCell align="right" style={{ backgroundColor: "red" }}>Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>

          {rows.map((row) => {
            return (
              <TableRow
              >
                <TableCell component="th" scope="row">
                  <Button variant='contained'>In progress</Button>
                </TableCell>
                <TableCell align="right">{row.calories}</TableCell>
                <TableCell align="right">{"row.fat"}</TableCell>
                <TableCell align="right">{"row.carbs"}</TableCell>
                <TableCell align="right"><EditOutlined /> <DeleteOutlineRounded /></TableCell>
              </TableRow>
            )
          })}

          
        </TableBody>
      </Table>
    </TableContainer>
  );
}

