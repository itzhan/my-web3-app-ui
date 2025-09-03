import { describe, expect, it } from 'vitest';
import { calculateTotalAmount } from "./calculateTotal";

describe('calculateTotal', () => {
  it('should sum numbers separated in newline', () => {
    const input = '100\n200\n300';
    const expectOut = 600;
    expect(calculateTotalAmount(input)).toBe(expectOut);
  })
  
  it('should sum numbers separated by commas', () => {
    const input = "100,200,300"
    const expectOut = 600;
    expect(calculateTotalAmount(input)).toBe(expectOut);
  })
  
  it('should handle a single number', () => {
     expect(calculateTotalAmount('500')).toBe(500);
   });
 
   it('should return 0 for an empty string', () => {
     expect(calculateTotalAmount('')).toBe(0);
   });
})