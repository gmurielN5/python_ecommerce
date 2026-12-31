import { ReactNode } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';

export type Column<Row> = {
  header: string;
  align?: 'left' | 'right';
  cell: (row: Row) => ReactNode;
};

type DataTableProps<Row> = {
  columns: Column<Row>[];
  rows: Row[];
};

export const DataTable = <Row extends { _id: number }>({
  columns,
  rows,
}: DataTableProps<Row>) => (
  <TableContainer>
    <Table>
      <TableHead>
        <TableRow>
          {columns.map(({ header, align }) => (
            <TableCell key={header} align={align}>
              {header}
            </TableCell>
          ))}
        </TableRow>
      </TableHead>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row._id} hover>
            {columns.map(({ header, align, cell }) => (
              <TableCell key={header} align={align}>
                {cell(row)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
);
