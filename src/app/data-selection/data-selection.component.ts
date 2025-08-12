import { Component } from '@angular/core';

interface TableItem {
  name: string;
  fontWeight: string;
}

interface ColumnItem {
  name: string;
  fontWeight: string;
}

@Component({
  selector: 'app-data-selection',
  templateUrl: './data-selection.component.html',
  styleUrls: ['./data-selection.component.css']
})
export class DataSelectionComponent {
  selectedTables: string[] = [];
  selectedColumns: string[] = [];
  selectAllTables = false;
  selectAllColumns = false;

  tableItems: TableItem[] = [
    { name: 'Users', fontWeight: 'medium' },
    { name: 'Orders', fontWeight: 'normal' },
    { name: 'Products', fontWeight: 'normal' },
    { name: 'Categories', fontWeight: 'normal' },
    { name: 'Customers', fontWeight: 'normal' },
    { name: 'Inventory', fontWeight: 'normal' }
  ];

  columnItems: ColumnItem[] = [
    { name: 'ID', fontWeight: 'medium' },
    { name: 'Name', fontWeight: 'normal' },
    { name: 'Email', fontWeight: 'normal' },
    { name: 'Phone', fontWeight: 'normal' },
    { name: 'Address', fontWeight: 'normal' },
    { name: 'Created At', fontWeight: 'normal' },
    { name: 'Updated At', fontWeight: 'normal' },
    { name: 'Status', fontWeight: 'normal' }
  ];

  handleTableSelectAll(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.selectAllTables = target.checked;
    
    if (this.selectAllTables) {
      this.selectedTables = this.tableItems.map(item => item.name);
    } else {
      this.selectedTables = [];
    }
  }

  handleColumnSelectAll(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.selectAllColumns = target.checked;
    
    if (this.selectAllColumns) {
      this.selectedColumns = this.columnItems.map(item => item.name);
    } else {
      this.selectedColumns = [];
    }
  }

  handleTableItemToggle(itemName: string, event: Event): void {
    const target = event.target as HTMLInputElement;
    const checked = target.checked;

    if (checked) {
      this.selectedTables.push(itemName);
    } else {
      this.selectedTables = this.selectedTables.filter(name => name !== itemName);
    }
    
    this.selectAllTables = this.selectedTables.length === this.tableItems.length;
  }

  handleColumnItemToggle(itemName: string, event: Event): void {
    const target = event.target as HTMLInputElement;
    const checked = target.checked;

    if (checked) {
      this.selectedColumns.push(itemName);
    } else {
      this.selectedColumns = this.selectedColumns.filter(name => name !== itemName);
    }
    
    this.selectAllColumns = this.selectedColumns.length === this.columnItems.length;
  }

  isTableSelected(itemName: string): boolean {
    return this.selectedTables.includes(itemName);
  }

  isColumnSelected(itemName: string): boolean {
    return this.selectedColumns.includes(itemName);
  }

  addColumn(): void {
    const newColumnName = `Column ${this.columnItems.length + 1}`;
    this.columnItems.push({ name: newColumnName, fontWeight: 'normal' });
  }
}